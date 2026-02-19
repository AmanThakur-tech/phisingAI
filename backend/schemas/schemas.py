from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# Auth Schemas
class UserRegister(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: "UserOut"

class TokenData(BaseModel):
    username: Optional[str] = None


# User Schemas
class UserOut(BaseModel):
    id: int
    username: str
    email: str
    role: str
    is_active: bool
    risk_score: float
    total_simulations: int
    phishing_caught: int
    phishing_missed: int
    created_at: datetime

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    is_active: Optional[bool] = None
    role: Optional[str] = None


# Simulation Schemas
class SimulationCreate(BaseModel):
    email_id: Optional[int] = None  # use template or random

class SimulationAction(BaseModel):
    simulation_id: int
    action: str  # clicked | reported | ignored

class SimulationOut(BaseModel):
    id: int
    email_subject: str
    email_body: str
    sender: str
    is_phishing: bool
    user_action: Optional[str]
    ai_verdict: Optional[bool]
    ai_confidence: Optional[float]
    risk_indicators: Optional[str]
    risk_delta: float
    created_at: datetime

    class Config:
        from_attributes = True


# Email for simulation display (pre-action)
class EmailDisplay(BaseModel):
    simulation_id: int
    subject: str
    body: str
    sender: str


# Leaderboard
class LeaderboardEntry(BaseModel):
    rank: int
    username: str
    risk_score: float
    total_simulations: int
    phishing_caught: int
    accuracy: float


# AI Analysis
class AIAnalysis(BaseModel):
    is_phishing: bool
    confidence: float
    risk_indicators: List[str]
    risk_score: float


# Admin
class AdminStats(BaseModel):
    total_users: int
    active_users: int
    total_simulations: int
    avg_risk_score: float
    phishing_rate: float
