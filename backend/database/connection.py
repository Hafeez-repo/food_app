import logging
import os
from urllib.parse import quote_plus, unquote
from dotenv import load_dotenv
from sqlalchemy import create_engine, event, text
from sqlalchemy.orm import declarative_base, sessionmaker

# Load backend/.env reliably regardless of working directory (e.g. Vercel api/index.py)
BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_PATH = os.path.join(BACKEND_DIR, ".env")
load_dotenv(ENV_PATH)
load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("database")


def normalize_db_url(url: str) -> str:
    """Safely format and URL-encode database credentials."""
    if not url:
        return url
    if url.startswith("postgres://"):
        url = url.replace("postgres://", "postgresql://", 1)
    if "://" in url and "@" in url:
        prefix, rest = url.split("://", 1)
        last_at = rest.rfind("@")
        userinfo = rest[:last_at]
        host_and_rest = rest[last_at + 1:]
        if ":" in userinfo:
            username, password = userinfo.split(":", 1)
            clean_pass = quote_plus(unquote(password))
            return f"{prefix}://{username}:{clean_pass}@{host_and_rest}"
    return url


DATABASE_URL = normalize_db_url(os.getenv("DATABASE_URL", "").strip())

engine = None
SessionLocal = None
Base = declarative_base()
DB_TYPE = "None"

is_placeholder = (
    not DATABASE_URL
    or "[YOUR-PASSWORD]" in DATABASE_URL
    or "YOUR_ACTUAL_PASSWORD_HERE" in DATABASE_URL
)

if not is_placeholder:
    try:
        connect_args = {}
        if DATABASE_URL.startswith("sqlite"):
            connect_args = {"check_same_thread": False}

        test_engine = create_engine(
            DATABASE_URL,
            connect_args=connect_args,
            pool_pre_ping=True,
        )
        with test_engine.connect() as conn:
            conn.execute(text("SELECT 1"))

        engine = test_engine
        SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
        DB_TYPE = "PostgreSQL" if "postgres" in DATABASE_URL else "Custom SQL"
        logger.info(f"Connected to remote database ({DB_TYPE}).")
    except Exception as e:
        logger.warning(f"Could not connect to configured DATABASE_URL: {e}")
        logger.info("Falling back to local SQLite database.")
        engine = None
        SessionLocal = None

if engine is None:
    try:
        sqlite_path = os.path.join(BACKEND_DIR, "food_app.db")
        SQLITE_URL = f"sqlite:///{sqlite_path}"
        engine = create_engine(
            SQLITE_URL,
            connect_args={"check_same_thread": False},
        )

        @event.listens_for(engine, "connect")
        def set_sqlite_pragma(dbapi_connection, connection_record):
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

        SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
        DB_TYPE = f"SQLite (local: {os.path.basename(sqlite_path)})"
        logger.info(f"Connected to local SQLite database: {sqlite_path}")
    except Exception as e:
        logger.error(f"Failed to initialize SQLite database: {e}")


def get_db():
    """FastAPI dependency to provide database session per request."""
    if SessionLocal is None:
        yield None
        return

    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
