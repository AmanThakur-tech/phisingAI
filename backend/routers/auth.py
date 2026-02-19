from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.models import User, EmailTemplate
from schemas.schemas import UserRegister, UserLogin, Token, UserOut
from utils.security import hash_password, verify_password, create_access_token
from ml.email_templates import EMAIL_TEMPLATES

router = APIRouter()


def seed_templates(db: Session):
    """Seed email templates if not present"""
    count = db.query(EmailTemplate).count()
    if count == 0:
        for t in EMAIL_TEMPLATES:
            template = EmailTemplate(**t)
            db.add(template)
        db.commit()


@router.post("/register", response_model=Token)
def register(user_data: UserRegister, db: Session = Depends(get_db)):
    # Seed templates on first user registration
    seed_templates(db)

    # Check existing
    if db.query(User).filter(User.email == user_data.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.query(User).filter(User.username == user_data.username).first():
        raise HTTPException(status_code=400, detail="Username already taken")

    # Create user
    is_first_user = db.query(User).count() == 0
    user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hash_password(user_data.password),
        role="admin" if is_first_user else "user",
        risk_score=50.0
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(data={"sub": user.username})
    return Token(access_token=token, token_type="bearer", user=UserOut.from_orm(user))


@router.post("/login", response_model=Token)
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == credentials.username).first()
    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account disabled")

    token = create_access_token(data={"sub": user.username})
    return Token(access_token=token, token_type="bearer", user=UserOut.from_orm(user))
