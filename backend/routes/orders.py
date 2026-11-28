"""
Orders routes — placing and retrieving orders.
All endpoints require a valid JWT (logged-in user).
"""
import base64
import hashlib
import hmac
import json
import os
import urllib.request
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database.connection import get_db
from models.models import CartItem, Food, Order, OrderItem, User
from routes.auth import get_current_user

router = APIRouter(prefix="/api/orders", tags=["orders"])

_DELIVERY_FEE = 49.0
_TAX_RATE = 0.05

RAZORPAY_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "rzp_test_U5dSN2c6GQ5uvf")
RAZORPAY_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "IU7qkOZVFohKaVhGpviWZDzM")


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class OrderCreate(BaseModel):
    customer_name: str
    customer_email: str
    customer_address: str
    customer_phone: str
    delivery_notes: str = ""
    payment_method: str = "card"  # 'card' | 'cash' | 'upi'


class RazorpayOrderCreate(BaseModel):
    amount: float  # In INR (e.g. 520.50)


class RazorpayPaymentVerify(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    customer_name: str
    customer_email: str
    customer_address: str
    customer_phone: str
    delivery_notes: str = ""
    payment_method: str = "card"


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _serialize_order(order: Order) -> dict:
    return {
        "id": order.id,
        "order_number": order.order_number,
        "user_id": order.user_id,
        "customer_name": order.customer_name,
        "customer_email": order.customer_email,
        "customer_address": order.customer_address,
        "customer_phone": order.customer_phone,
        "delivery_notes": order.delivery_notes,
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "subtotal": order.subtotal,
        "delivery_fee": order.delivery_fee,
        "tax_amount": order.tax_amount,
        "total_amount": order.total_amount,
        "status": order.status,
        "created_at": order.created_at.isoformat() if order.created_at else None,
        "items": [
            {
                "id": oi.id,
                "food_id": oi.food_id,
                "food_name": oi.food_name,
                "restaurant_name": oi.restaurant_name,
                "unit_price": oi.unit_price,
                "quantity": oi.quantity,
                "line_total": oi.line_total,
                "image": oi.image,
            }
            for oi in order.items
        ],
    }


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@router.post("", status_code=201)
def create_order(
    body: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Create a new order from the current user's cart.
    Cart must not be empty. Cart is cleared after a successful order.
    """
    if db is None:
        raise HTTPException(status_code=503, detail="Database unavailable")

    # Fetch cart
    cart_items: List[CartItem] = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id)
        .all()
    )
    if not cart_items:
        raise HTTPException(
            status_code=400,
            detail="Your cart is empty. Add items before placing an order.",
        )

    # Calculate totals
    subtotal = sum(ci.food.price * ci.quantity for ci in cart_items if ci.food)
    tax = round(subtotal * _TAX_RATE, 2)
    total = round(subtotal + _DELIVERY_FEE + tax, 2)

    # Create order header
    new_order = Order(
        order_number="FE-PENDING",  # updated after flush gives us the PK
        user_id=current_user.id,
        customer_name=body.customer_name.strip(),
        customer_email=body.customer_email.strip().lower(),
        customer_address=body.customer_address.strip(),
        customer_phone=body.customer_phone.strip(),
        delivery_notes=body.delivery_notes.strip(),
        payment_method=body.payment_method,
        payment_status="Paid" if body.payment_method in ("card", "upi") else "COD",
        subtotal=round(subtotal, 2),
        delivery_fee=_DELIVERY_FEE,
        tax_amount=tax,
        total_amount=total,
        status="Pending",
    )
    db.add(new_order)
    db.flush()  # get new_order.id without committing

    # Set human-readable order number
    new_order.order_number = f"FE-{new_order.id:06d}"

    # Create order items (denormalised for history accuracy)
    for ci in cart_items:
        food: Food = ci.food
        if not food:
            continue
        restaurant_name = (
            food.restaurant_rel.name if food.restaurant_rel else "Foodie Partner"
        )
        oi = OrderItem(
            order_id=new_order.id,
            food_id=food.id,
            food_name=food.name,
            restaurant_name=restaurant_name,
            unit_price=food.price,
            quantity=ci.quantity,
            line_total=round(food.price * ci.quantity, 2),
            image=food.image,
        )
        db.add(oi)

    # Clear the cart
    db.query(CartItem).filter(CartItem.user_id == current_user.id).delete(
        synchronize_session=False
    )

    db.commit()
    db.refresh(new_order)

    return {
        "message": "Order placed successfully!",
        "order_id": new_order.id,
        "order_number": new_order.order_number,
        "status": new_order.status,
        "total_amount": new_order.total_amount,
        "estimated_delivery": "30-40 mins",
    }


@router.post("/razorpay-order")
def create_razorpay_order(
    body: RazorpayOrderCreate,
    current_user: User = Depends(get_current_user),
):
    """
    Generate an official Razorpay Order ID for online checkout (GPay / Cards / NetBanking / UPI).
    """
    amount_in_paise = int(round(body.amount * 100))
    if amount_in_paise <= 0:
        raise HTTPException(status_code=400, detail="Invalid order amount")

    url = "https://api.razorpay.com/v1/orders"
    payload = json.dumps({
        "amount": amount_in_paise,
        "currency": "INR",
        "receipt": f"rcpt_usr_{current_user.id}_{int(round(body.amount))}",
        "notes": {
            "user_id": str(current_user.id),
            "email": current_user.email,
        }
    }).encode("utf-8")

    auth_str = f"{RAZORPAY_KEY_ID}:{RAZORPAY_KEY_SECRET}"
    b64_auth = base64.b64encode(auth_str.encode("ascii")).decode("ascii")

    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Basic {b64_auth}",
        },
        method="POST"
    )

    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            return {
                "razorpay_order_id": res_data.get("id"),
                "amount": res_data.get("amount"),
                "currency": res_data.get("currency", "INR"),
                "key_id": RAZORPAY_KEY_ID,
            }
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to create Razorpay order: {str(e)}")


@router.post("/verify-payment", status_code=201)
def verify_payment_and_place_order(
    body: RazorpayPaymentVerify,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Verify HMAC SHA256 signature from Razorpay and immediately convert the cart to a confirmed order.
    """
    if db is None:
        raise HTTPException(status_code=503, detail="Database unavailable")

    # 1. Verify Razorpay cryptographic signature
    generated_signature = hmac.new(
        RAZORPAY_KEY_SECRET.encode("utf-8"),
        f"{body.razorpay_order_id}|{body.razorpay_payment_id}".encode("utf-8"),
        hashlib.sha256
    ).hexdigest()

    if not hmac.compare_digest(generated_signature, body.razorpay_signature):
        raise HTTPException(status_code=400, detail="Invalid payment signature. Payment verification failed.")

    # 2. Fetch cart items
    cart_items: List[CartItem] = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id)
        .all()
    )
    if not cart_items:
        raise HTTPException(
            status_code=400,
            detail="Your cart is empty. Cannot finalize order.",
        )

    # 3. Calculate totals
    subtotal = sum(ci.food.price * ci.quantity for ci in cart_items if ci.food)
    tax = round(subtotal * _TAX_RATE, 2)
    total = round(subtotal + _DELIVERY_FEE + tax, 2)

    # 4. Create confirmed order
    new_order = Order(
        order_number="FE-PENDING",
        user_id=current_user.id,
        customer_name=body.customer_name.strip(),
        customer_email=body.customer_email.strip().lower(),
        customer_address=body.customer_address.strip(),
        customer_phone=body.customer_phone.strip(),
        delivery_notes=body.delivery_notes.strip(),
        payment_method=body.payment_method,
        payment_status="Paid (Razorpay)",
        subtotal=round(subtotal, 2),
        delivery_fee=_DELIVERY_FEE,
        tax_amount=tax,
        total_amount=total,
        status="Confirmed",
    )
    db.add(new_order)
    db.flush()

    new_order.order_number = f"FE-{new_order.id:06d}"

    # 5. Populate items
    for ci in cart_items:
        food: Food = ci.food
        if not food:
            continue
        restaurant_name = (
            food.restaurant_rel.name if food.restaurant_rel else "Foodie Partner"
        )
        oi = OrderItem(
            order_id=new_order.id,
            food_id=food.id,
            food_name=food.name,
            restaurant_name=restaurant_name,
            unit_price=food.price,
            quantity=ci.quantity,
            line_total=round(food.price * ci.quantity, 2),
            image=food.image,
        )
        db.add(oi)

    # 6. Clear cart
    db.query(CartItem).filter(CartItem.user_id == current_user.id).delete(
        synchronize_session=False
    )

    db.commit()
    db.refresh(new_order)

    return {
        "message": "Payment verified and order placed successfully!",
        "order_id": new_order.id,
        "order_number": new_order.order_number,
        "status": new_order.status,
        "payment_id": body.razorpay_payment_id,
        "total_amount": new_order.total_amount,
        "estimated_delivery": "30-40 mins",
    }



@router.get("")
def get_my_orders(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return all orders belonging to the authenticated user (newest first)."""
    orders = (
        db.query(Order)
        .filter(Order.user_id == current_user.id)
        .order_by(Order.created_at.desc())
        .all()
    )
    return [_serialize_order(o) for o in orders]


@router.get("/{order_id}")
def get_order_by_id(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a single order if it belongs to the authenticated user."""
    order = (
        db.query(Order)
        .filter(Order.id == order_id, Order.user_id == current_user.id)
        .first()
    )
    if not order:
        raise HTTPException(status_code=404, detail="Order not found.")
    return _serialize_order(order)
