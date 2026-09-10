from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database.connection import get_db
from models.models import Category
from database.seed import DEFAULT_CATEGORIES

router = APIRouter(prefix="/api/categories", tags=["categories"])

@router.get("")
def get_categories(db: Session = Depends(get_db)):
    if db is not None:
        try:
            categories = db.query(Category).all()
            if categories:
                return [
                    {
                        "id": c.id,
                        "name": c.name,
                        "slug": c.slug,
                        "image": c.image,
                    }
                    for c in categories
                ]
        except Exception as e:
            print(f"PostgreSQL Query Error: {e}")

    # Fallback to default in-memory categories
    return DEFAULT_CATEGORIES
