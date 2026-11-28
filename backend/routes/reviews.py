"""
Customer reviews & 5-star ratings routes.
GET /api/reviews is public; POST and DELETE require an authenticated user.
"""
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database.connection import get_db
from models.models import Review, User
from routes.auth import get_current_user

router = APIRouter(prefix="/api/reviews", tags=["reviews"])


class ReviewCreate(BaseModel):
    rating: int
    comment: str
    dish_name: Optional[str] = None


def _serialize_review(r: Review) -> dict:
    return {
        "id": r.id,
        "user_id": r.user_id,
        "customer_name": r.customer_name,
        "rating": r.rating,
        "comment": r.comment,
        "dish_name": r.dish_name,
        "verified": r.user_id is not None,
        "created_at": r.created_at.isoformat() if r.created_at else None,
    }


@router.get("")
def get_reviews(db: Session = Depends(get_db)):
    """Return all customer reviews, average rating, and 5-star breakdown."""
    if db is None:
        return {
            "average_rating": 0.0,
            "total_reviews": 0,
            "rating_breakdown": {"5": 0, "4": 0, "3": 0, "2": 0, "1": 0},
            "reviews": [],
        }

    reviews = db.query(Review).order_by(Review.created_at.desc()).all()
    total = len(reviews)
    breakdown = {"5": 0, "4": 0, "3": 0, "2": 0, "1": 0}
    rating_sum = 0

    for r in reviews:
        rating_sum += r.rating
        key = str(max(1, min(5, r.rating)))
        breakdown[key] += 1

    avg = round(rating_sum / total, 1) if total > 0 else 0.0

    return {
        "average_rating": avg,
        "total_reviews": total,
        "rating_breakdown": breakdown,
        "reviews": [_serialize_review(r) for r in reviews],
    }


@router.post("", status_code=201)
def create_review(
    body: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Submit a 1-5 star customer review (requires login)."""
    if db is None:
        raise HTTPException(status_code=503, detail="Database unavailable")

    if body.rating < 1 or body.rating > 5:
        raise HTTPException(status_code=422, detail="Rating must be between 1 and 5 stars.")

    comment = body.comment.strip()
    if len(comment) < 3:
        raise HTTPException(status_code=422, detail="Please write a short review (at least 3 characters).")

    dish_name = body.dish_name.strip() if body.dish_name else None

    review = Review(
        user_id=current_user.id,
        customer_name=current_user.name,
        rating=body.rating,
        comment=comment,
        dish_name=dish_name or None,
    )
    db.add(review)
    db.commit()
    db.refresh(review)

    return {"message": "Thank you for your feedback!", "review": _serialize_review(review)}


@router.delete("/{review_id}")
def delete_review(
    review_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Allow an authenticated user to delete their own review."""
    if db is None:
        raise HTTPException(status_code=503, detail="Database unavailable")

    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found.")
    if review.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only delete your own reviews.")

    db.delete(review)
    db.commit()
    return {"message": "Review deleted."}
