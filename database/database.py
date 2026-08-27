from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from models import Base

# PostgreSQL Connection URL
DATABASE_URL = (
    "postgresql://postgres:aanshi@localhost:5432/smart_traffic_db"
)

# Engine Creation
engine = create_engine(
    DATABASE_URL
)

# Session Factory
SessionLocal = sessionmaker(
    autocommit = False,
    autoflush = False,
    bind = engine
)

# Create All Tables
def create_tables():
    Base.metadata.create_all(
        bind =engine
    )

if __name__ == "__main__":
    create_tables()
    print(
        "Database tables created successfully."
    )