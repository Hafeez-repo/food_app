from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database.connection import get_db
from models.models import Restaurant
from database.seed import DEFAULT_RESTAURANTS

router = APIRouter(prefix="/api/restaurants", tags=["restaurants"])

@router.get("")
def get_restaurants(db: Session = Depends(get_db)):
    if db is not None:
        try:
            restaurants = db.query(Restaurant).all()
            if restaurants:
                return [
                    {
                        "id": r.id,
                        "name": r.name,
                        "cuisine": r.cuisine,
                        "rating": r.rating,
                        "deliveryTime": r.delivery_time,
                        "priceForTwo": r.price_for_two,
                        "image": r.image,
                    }
                    for r in restaurants
                ]
        except Exception as e:
            print(f"PostgreSQL Query Error: {e}")

    # Fallback to default in-memory restaurants
    return DEFAULT_RESTAURANTS
