from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(20), default="user")  # user | admin
    is_active = Column(Boolean, default=True)
    risk_score = Column(Float, default=50.0)
    total_simulations = Column(Integer, default=0)
    phishing_caught = Column(Integer, default=0)
    phishing_missed = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    simulations = relationship("Simulation", back_populates="user")


class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    email_subject = Column(String(255), nullable=False)
    email_body = Column(Text, nullable=False)
    sender = Column(String(100), nullable=False)
    is_phishing = Column(Boolean, nullable=False)
    user_action = Column(String(50))  # clicked | reported | ignored
    ai_verdict = Column(Boolean)
    ai_confidence = Column(Float)
    risk_indicators = Column(Text)  # JSON string
    risk_delta = Column(Float, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="simulations")


class EmailTemplate(Base):
    __tablename__ = "email_templates"

    id = Column(Integer, primary_key=True, index=True)
    subject = Column(String(255), nullable=False)
    body = Column(Text, nullable=False)
    sender = Column(String(100), nullable=False)
    is_phishing = Column(Boolean, nullable=False)
    difficulty = Column(String(20), default="medium")  # easy | medium | hard
    category = Column(String(50))  # banking | social | corporate | delivery
    created_at = Column(DateTime(timezone=True), server_default=func.now())
