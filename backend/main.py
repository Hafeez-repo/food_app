from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from sqlalchemy.orm import Session
from routes.restaurants import router as restaurants_router
from routes.foods import router as foods_router
from routes.orders import router as orders_router
from routes.auth import router as auth_router
from routes.cart import router as cart_router
from routes.reviews import router as reviews_router
from routes.ai_chef import router as ai_chef_router
from database.seed import init_db
from database.connection import get_db, DB_TYPE, engine
from models.models import Restaurant, Category, User, Order

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize and seed database tables on startup
    init_db()
    yield

app = FastAPI(title="Food Delivery API", lifespan=lifespan)

# Configure CORS for React frontend (dev + production Vercel URLs)
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app$|^http://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(cart_router)
app.include_router(reviews_router)
app.include_router(ai_chef_router)
app.include_router(restaurants_router)
app.include_router(foods_router)
app.include_router(orders_router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to Food Delivery API",
        "database": DB_TYPE,
        "status": "online"
    }

@app.get("/api/db-status")
def get_db_status(db: Session = Depends(get_db)):
    if db is None or engine is None:
        return {
            "connected": False,
            "error": "Database session not available"
        }
    try:
        categories_count = db.query(Category).count()
        restaurants_count = db.query(Restaurant).count()
        users_count = db.query(User).count()
        orders_count = db.query(Order).count()
        return {
            "connected": True,
            "database_type": DB_TYPE,
            "counts": {
                "categories": categories_count,
                "restaurants": restaurants_count,
                "users": users_count,
                "orders": orders_count,
            }
        }
    except Exception as e:
        return {
            "connected": False,
            "error": str(e)
        }
