"""
Cart routes — all endpoints require a valid JWT (logged-in user).
Cart items are stored per-user in the `cart_items` table.
"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database.connection import get_db
from database.seed import (
    DEFAULT_FOODS_BY_ID,
    DEFAULT_OFFER_FOODS_BY_ID,
    _resolve_food_kwargs,
    _resolve_offer_food_kwargs,
)
from models.models import CartItem, Category, Food, User
from routes.auth import get_current_user

router = APIRouter(prefix="/api/cart", tags=["cart"])


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class CartAddRequest(BaseModel):
    food_id: str
    quantity: int = 1


class CartUpdateRequest(BaseModel):
    quantity: int


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _serialize_cart_item(ci: CartItem) -> dict:
    """Return a JSON-serialisable dict for a CartItem with its food data."""
    food: Food = ci.food
    return {
        "id": ci.id,
        "food_id": ci.food_id,
        "quantity": ci.quantity,
        "name": food.name if food else "Unknown",
        "price": food.price if food else 0,
        "image": food.image if food else None,
        "category": food.category if food else None,
        "restaurant": (
            food.restaurant_rel.name if food and food.restaurant_rel else "Foodie Partner"
        ),
        "updated_at": ci.updated_at.isoformat() if ci.updated_at else None,
    }


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@router.get("")
def get_cart(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return all cart items for the authenticated user."""
    items = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id)
        .order_by(CartItem.created_at.asc())
        .all()
    )
    return [_serialize_cart_item(ci) for ci in items]


@router.post("", status_code=201)
def add_to_cart(
    body: CartAddRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Add a food item to the cart or increment its quantity if already present."""
    if body.quantity < 1:
        raise HTTPException(status_code=422, detail="Quantity must be at least 1.")

    food = db.query(Food).filter(Food.id == body.food_id).first()
    if not food and body.food_id in DEFAULT_OFFER_FOODS_BY_ID:
        offer_meta = DEFAULT_OFFER_FOODS_BY_ID[body.food_id]
        food = Food(**_resolve_offer_food_kwargs(db, offer_meta))
        db.add(food)
        db.commit()
        db.refresh(food)
    elif not food and body.food_id in DEFAULT_FOODS_BY_ID:
        food_meta = DEFAULT_FOODS_BY_ID[body.food_id]
        # Ensure category exists first if new category (e.g. snacks / arabian)
        cat_exists = db.query(Category).filter(Category.slug == food_meta["category_slug"]).first()
        if not cat_exists:
            db.add(Category(name=food_meta["category"], slug=food_meta["category_slug"], image=food_meta.get("image")))
            db.commit()
        food = Food(**_resolve_food_kwargs(db, food_meta))
        db.add(food)
        db.commit()
        db.refresh(food)
    if not food:
        raise HTTPException(status_code=404, detail=f"Food '{body.food_id}' not found.")

    existing = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.food_id == body.food_id)
        .first()
    )

    if existing:
        existing.quantity += body.quantity
        db.commit()
        db.refresh(existing)
        return {"message": "Cart updated", "item": _serialize_cart_item(existing)}

    ci = CartItem(user_id=current_user.id, food_id=body.food_id, quantity=body.quantity)
    db.add(ci)
    db.commit()
    db.refresh(ci)
    return {"message": "Item added to cart", "item": _serialize_cart_item(ci)}


@router.put("/{food_id}")
def update_cart_item(
    food_id: str,
    body: CartUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Set a specific quantity for a cart item. Removes it if quantity <= 0."""
    ci = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.food_id == food_id)
        .first()
    )
    if not ci:
        raise HTTPException(status_code=404, detail="Item not in cart.")

    if body.quantity <= 0:
        db.delete(ci)
        db.commit()
        return {"message": "Item removed from cart"}

    ci.quantity = body.quantity
    db.commit()
    db.refresh(ci)
    return {"message": "Quantity updated", "item": _serialize_cart_item(ci)}


@router.delete("/{food_id}")
def remove_cart_item(
    food_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Remove a single food item from the cart."""
    ci = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.food_id == food_id)
        .first()
    )
    if not ci:
        raise HTTPException(status_code=404, detail="Item not in cart.")

    db.delete(ci)
    db.commit()
    return {"message": "Item removed from cart"}


@router.delete("")
def clear_cart(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Remove all items from the authenticated user's cart."""
    deleted = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id)
        .delete(synchronize_session=False)
    )
    db.commit()
    return {"message": f"Cart cleared ({deleted} items removed)"}
