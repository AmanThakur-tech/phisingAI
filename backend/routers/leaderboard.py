from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import desc
from database import get_db
from models.models import User
from schemas.schemas import LeaderboardEntry
from utils.security import get_current_user
from typing import List

router = APIRouter()


@router.get("/", response_model=List[LeaderboardEntry])
def get_leaderboard(
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    users = (
        db.query(User)
        .filter(User.is_active == True, User.total_simulations > 0)
        .order_by(User.risk_score.asc())  # Lower risk = better
        .limit(limit)
        .all()
    )

    result = []
    for rank, user in enumerate(users, 1):
        accuracy = 0.0
        if user.total_simulations > 0:
            accuracy = round((user.phishing_caught / max(user.total_simulations, 1)) * 100, 1)
        result.append(LeaderboardEntry(
            rank=rank,
            username=user.username,
            risk_score=user.risk_score,
            total_simulations=user.total_simulations,
            phishing_caught=user.phishing_caught,
            accuracy=accuracy,
        ))

    return result
