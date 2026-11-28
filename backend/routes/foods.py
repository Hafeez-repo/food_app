"""
Food and category endpoints.
No authentication required — public read-only catalog.
"""
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from database.connection import get_db
from database.seed import DEFAULT_CATEGORIES
from models.models import Category, Food

router = APIRouter(tags=["foods"])


# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------

@router.get("/api/categories")
def get_categories(db: Session = Depends(get_db)):
    """Return all food categories."""
    if db is not None:
        try:
            categories = db.query(Category).order_by(Category.id).all()
            if categories:
                return [
                    {"id": c.id, "name": c.name, "slug": c.slug, "image": c.image}
                    for c in categories
                ]
        except Exception as e:
            print(f"[foods] Category query error: {e}")

    # Fallback: in-memory seed data
    return DEFAULT_CATEGORIES


# ---------------------------------------------------------------------------
# Foods
# ---------------------------------------------------------------------------

def _serialize_food(food: Food) -> dict:
    return {
        "id": food.id,
        "name": food.name,
        "description": food.description,
        "price": food.price,
        "rating": food.rating,
        "reviews": food.reviews,
        "prepTime": food.prep_time,
        "badge": food.badge,
        "isVeg": food.is_veg,
        "category": food.category,
        "categorySlug": food.category_slug,
        "restaurantId": food.restaurant_id,
        "restaurant": (
            food.restaurant_rel.name if food.restaurant_rel else "Foodie Partner"
        ),
        "image": food.image,
    }


@router.get("/api/foods")
def get_foods(
    category_slug: Optional[str] = Query(None, alias="category_slug"),
    q: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    """
    Return all foods.
    Optional filters:
      - `category_slug` — filter by category slug (e.g. 'pizza')
      - `q` — full-text search on food name
    """
    if db is None:
        return []

    try:
        query = db.query(Food)
        if category_slug and category_slug.lower() != "all":
            query = query.filter(Food.category_slug == category_slug.lower())
        if q:
            query = query.filter(Food.name.ilike(f"%{q}%"))
        foods = query.order_by(Food.name).all()
        return [_serialize_food(f) for f in foods]
    except Exception as e:
        print(f"[foods] Food query error: {e}")
        return []
