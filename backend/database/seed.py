import logging
from sqlalchemy.orm import Session
from database.connection import engine, SessionLocal, Base
from models.models import Category, Restaurant

logger = logging.getLogger("database.seed")

DEFAULT_CATEGORIES = [
    { "name": "Pizza", "slug": "pizza", "image": "🍕" },
    { "name": "Burger", "slug": "burger", "image": "🍔" },
    { "name": "Biryani & Indian", "slug": "indian", "image": "🍛" },
    { "name": "Chinese & Asian", "slug": "chinese", "image": "🥡" },
    { "name": "Rolls & Wraps", "slug": "rolls", "image": "🌯" },
    { "name": "South Indian", "slug": "south-indian", "image": "🥞" },
    { "name": "Desserts & Sweets", "slug": "desserts", "image": "🍰" },
    { "name": "Drinks & Shakes", "slug": "drinks", "image": "🥤" },
]

DEFAULT_RESTAURANTS = [
    {
        "name": "Punjab Grill & Dhaba",
        "cuisine": "North Indian • Mughlai • Tandoor",
        "rating": 4.9,
        "delivery_time": "25-35 min",
        "price_for_two": "₹500 for two",
        "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Bawarchi Biryani House",
        "cuisine": "Hyderabadi • Biryani • Kebabs",
        "rating": 4.8,
        "delivery_time": "30-40 min",
        "price_for_two": "₹450 for two",
        "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Pizza Paradiso & Bakery",
        "cuisine": "Italian • Gourmet Pizza • Pasta",
        "rating": 4.7,
        "delivery_time": "20-30 min",
        "price_for_two": "₹400 for two",
        "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "The Burger Club",
        "cuisine": "Burgers • Fast Food • Shakes",
        "rating": 4.8,
        "delivery_time": "15-25 min",
        "price_for_two": "₹350 for two",
        "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Dragon Wok Kitchen",
        "cuisine": "Chinese • Dim Sums • Noodles",
        "rating": 4.6,
        "delivery_time": "25-35 min",
        "price_for_two": "₹400 for two",
        "image": "https://images.unsplash.com/photo-1525755662778-989d0524087e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Mithai & Sweet Treat Cafe",
        "cuisine": "Desserts • Traditional Sweets • Beverages",
        "rating": 4.9,
        "delivery_time": "15-20 min",
        "price_for_two": "₹250 for two",
        "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Dosa Corner & South Express",
        "cuisine": "South Indian • Filter Coffee • Tiffin",
        "rating": 4.8,
        "delivery_time": "20-30 min",
        "price_for_two": "₹300 for two",
        "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Tokyo Sushi & Asian Bar",
        "cuisine": "Japanese • Sushi • Ramen",
        "rating": 4.9,
        "delivery_time": "30-40 min",
        "price_for_two": "₹700 for two",
        "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        "name": "Chai Point & Street Bites",
        "cuisine": "Street Food • Chai • Snacks",
        "rating": 4.7,
        "delivery_time": "15-20 min",
        "price_for_two": "₹200 for two",
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    }
]

def init_db():
    if engine is None:
        logger.info("Database engine not initialized (waiting for valid DATABASE_URL).")
        return

    try:
        # Create all tables
        Base.metadata.create_all(bind=engine)
        logger.info("PostgreSQL tables checked/created.")

        db: Session = SessionLocal()
        try:
            # Seed categories if empty
            if db.query(Category).count() == 0:
                for cat in DEFAULT_CATEGORIES:
                    db.add(Category(**cat))
                db.commit()
                logger.info("Default categories seeded to PostgreSQL.")

            # Seed restaurants if empty
            if db.query(Restaurant).count() == 0:
                for rest in DEFAULT_RESTAURANTS:
                    db.add(Restaurant(**rest))
                db.commit()
                logger.info("Default restaurants seeded to PostgreSQL.")
        finally:
            db.close()
    except Exception as e:
        logger.error(f"Error initializing/seeding database: {e}")
