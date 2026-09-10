from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Boolean
from datetime import datetime
from database.connection import Base

class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    slug = Column(String, unique=True, index=True, nullable=False)
    image = Column(String)

class Restaurant(Base):
    __tablename__ = "restaurants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    cuisine = Column(String)
    rating = Column(Float, default=4.5)
    delivery_time = Column(String)
    price_for_two = Column(String)
    image = Column(String)

class Food(Base):
    __tablename__ = "foods"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    description = Column(Text)
    price = Column(Float, nullable=False)
    rating = Column(Float, default=4.5)
    reviews = Column(Integer, default=50)
    prep_time = Column(String, default="20-25 min")
    badge = Column(String, nullable=True)
    is_veg = Column(Boolean, default=True)
    category = Column(String, nullable=False, index=True)
    category_slug = Column(String, nullable=False, index=True)
    image = Column(String)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, nullable=True)
    customer_name = Column(String)
    customer_address = Column(Text)
    customer_phone = Column(String)
    items_json = Column(Text)  # JSON serialized cart items
    total_amount = Column(Float, default=0.0)
    status = Column(String, default="Pending")  # Pending, Preparing, Out for Delivery, Delivered
    created_at = Column(DateTime, default=datetime.utcnow)
