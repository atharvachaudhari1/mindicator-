# Run once to create test users: python seed_user.py
# Run from backend folder: cd backend && python seed_user.py

from database import engine, Base, SessionLocal
from models import User
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Create tables if needed
Base.metadata.create_all(bind=engine)

db = SessionLocal()

# Default password for all test users
PASSWORD = "trace123"
hashed = pwd_context.hash(PASSWORD)

test_users = [
    {"username": "collector1", "email": "collector@test.com", "full_name": "Test Collector", "location": "Punjab", "role": "COLLECTOR"},
    {"username": "processor1", "email": "processor@test.com", "full_name": "Test Processor", "location": "Delhi", "role": "PROCESSOR"},
    {"username": "regulator1", "email": "regulator@test.com", "full_name": "Test Regulator", "location": "Chandigarh", "role": "REGULATOR"},
    {"username": "consumer1", "email": "consumer@test.com", "full_name": "Test Consumer", "location": "Mumbai", "role": "CONSUMER"},
    {"username": "ngo1", "email": "ngo@test.com", "full_name": "Test NGO", "location": "Bangalore", "role": "NGO"},
]

for u in test_users:
    if db.query(User).filter(User.username == u["username"]).first():
        print(f"User {u['username']} already exists, skip.")
        continue
    user = User(
        username=u["username"],
        email=u["email"],
        hashed_password=hashed,
        full_name=u["full_name"],
        location=u["location"],
        role=u["role"],
        reputation_score=100 if u["role"] == "COLLECTOR" else 0,
    )
    db.add(user)
    print(f"Created: {u['username']} ({u['role']})")

db.commit()
db.close()
print("\nDone. Use password: trace123 for any of the users above.")
