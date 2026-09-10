import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database.connection import get_db
from models.models import Order

router = APIRouter(prefix="/api/orders", tags=["orders"])

class OrderItem(BaseModel):
    id: Optional[int] = None
    name: str
    price: float
    quantity: int

class OrderCreate(BaseModel):
    customer_name: str
    customer_address: str
    customer_phone: str
    items: List[dict]
    total_amount: float
    user_id: Optional[int] = None

@router.get("")
def get_all_orders(db: Session = Depends(get_db)):
    """Retrieve all orders from the database."""
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection unavailable")
    
    orders = db.query(Order).order_by(Order.created_at.desc()).all()
    results = []
    for order in orders:
        items = []
        try:
            items = json.loads(order.items_json) if order.items_json else []
        except Exception:
            items = order.items_json
        
        results.append({
            "id": order.id,
            "customer_name": order.customer_name,
            "customer_address": order.customer_address,
            "customer_phone": order.customer_phone,
            "items": items,
            "total_amount": order.total_amount,
            "status": order.status,
            "created_at": order.created_at.isoformat() if order.created_at else None,
        })
    return results

@router.get("/{order_id}")
def get_order_by_id(order_id: int, db: Session = Depends(get_db)):
    """Retrieve a single order by ID."""
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection unavailable")
    
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    items = []
    try:
        items = json.loads(order.items_json) if order.items_json else []
    except Exception:
        items = order.items_json

    return {
        "id": order.id,
        "customer_name": order.customer_name,
        "customer_address": order.customer_address,
        "customer_phone": order.customer_phone,
        "items": items,
        "total_amount": order.total_amount,
        "status": order.status,
        "created_at": order.created_at.isoformat() if order.created_at else None,
    }

@router.post("")
def create_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    """Create a new order in the database."""
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection unavailable")
    
    new_order = Order(
        customer_name=order_data.customer_name,
        customer_address=order_data.customer_address,
        customer_phone=order_data.customer_phone,
        items_json=json.dumps(order_data.items),
        total_amount=order_data.total_amount,
        user_id=order_data.user_id,
        status="Pending",
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    
    return {
        "message": "Order created successfully",
        "order_id": new_order.id,
        "status": new_order.status,
        "total_amount": new_order.total_amount,
    }
