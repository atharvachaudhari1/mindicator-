# Fix 500 on login: reset all test users' passwords. Run from backend: python reset_passwords.py
import bcrypt
from database import SessionLocal
from models import User

db = SessionLocal()
PASSWORD = "trace123"
hashed = bcrypt.hashpw(PASSWORD.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

for user in db.query(User).all():
    user.hashed_password = hashed
    print("Reset password for:", user.username)
db.commit()
db.close()
print("Done. Use password: trace123 for all users.")
