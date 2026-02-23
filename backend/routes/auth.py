# /backend/routes/auth.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models, schemas

router = APIRouter(prefix="/auth", tags=["Authentication"])

def get_password_hash(password: str) -> str:
    import bcrypt
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

def verify_password(plain: str, hashed: str) -> bool:
    import bcrypt
    if not hashed:
        return False
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False

@router.post("/signup", response_model=schemas.Token)
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # 1. Check if user exists
    if db.query(models.User).filter(models.User.username == user.username).first():
        raise HTTPException(status_code=400, detail="Username taken")

    # 2. Create User (empty email -> None to avoid unique constraint)
    new_user = models.User(
        username=user.username,
        email=(user.email and user.email.strip()) or None,
        hashed_password=get_password_hash(user.password),
        full_name=user.full_name,
        location=user.location,
        role=user.role, 
        reputation_score=100 if user.role == "COLLECTOR" else 0
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "access_token": str(new_user.id),
        "token_type": "bearer",
        "user_id": new_user.id,
        "role": str(new_user.role) if new_user.role else "COLLECTOR"
    }

@router.post("/login", response_model=schemas.Token)
def login(creds: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == creds.username).first()
    if not user:
        raise HTTPException(status_code=400, detail="Invalid Credentials")

    try:
        ok = verify_password(creds.password, user.hashed_password)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid Credentials")
    if not ok:
        raise HTTPException(status_code=400, detail="Invalid Credentials")

    return {
        "access_token": str(user.id),
        "token_type": "bearer",
        "user_id": user.id,
        "role": str(user.role) if user.role else "COLLECTOR"
    }

@router.get("/user/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "id": user.id,
        "username": user.username,
        "full_name": user.full_name,
        "location": user.location,
        "role": user.role,
        "impact_tokens": user.impact_tokens
    }
