from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models.models import User, Simulation
from schemas.schemas import UserOut, UserUpdate, AdminStats
from utils.security import require_admin
from typing import List

router = APIRouter()


@router.get("/stats", response_model=AdminStats)
def get_admin_stats(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin)
):
    total_users = db.query(User).count()
    active_users = db.query(User).filter(User.is_active == True).count()
    total_simulations = db.query(Simulation).count()
    avg_risk = db.query(func.avg(User.risk_score)).scalar() or 50.0
    phishing_sims = db.query(Simulation).filter(Simulation.is_phishing == True).count()
    phishing_rate = (phishing_sims / total_simulations * 100) if total_simulations else 0

    return AdminStats(
        total_users=total_users,
        active_users=active_users,
        total_simulations=total_simulations,
        avg_risk_score=round(avg_risk, 1),
        phishing_rate=round(phishing_rate, 1),
    )


@router.get("/users", response_model=List[UserOut])
def get_all_users(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin)
):
    return db.query(User).order_by(User.created_at.desc()).all()


@router.patch("/users/{user_id}", response_model=UserOut)
def update_user(
    user_id: int,
    update_data: UserUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.id == admin.id:
        raise HTTPException(status_code=400, detail="Cannot modify your own account")

    if update_data.is_active is not None:
        user.is_active = update_data.is_active
    if update_data.role is not None:
        if update_data.role not in ["user", "admin"]:
            raise HTTPException(status_code=400, detail="Role must be 'user' or 'admin'")
        user.role = update_data.role

    db.commit()
    db.refresh(user)
    return user


@router.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.id == admin.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own account")
    db.delete(user)
    db.commit()
    return {"message": "User deleted"}
