import json
import random
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models.models import User, Simulation, EmailTemplate
from schemas.schemas import SimulationAction, EmailDisplay, SimulationOut
from utils.security import get_current_user
from ml.detector import analyze_email, calculate_risk_delta, clamp_risk_score

router = APIRouter()


@router.post("/start", response_model=EmailDisplay)
def start_simulation(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Start a new simulation - returns an email to evaluate"""
    templates = db.query(EmailTemplate).all()
    if not templates:
        raise HTTPException(status_code=404, detail="No email templates found")

    template = random.choice(templates)

    sim = Simulation(
        user_id=current_user.id,
        email_subject=template.subject,
        email_body=template.body,
        sender=template.sender,
        is_phishing=template.is_phishing,
    )
    db.add(sim)
    db.commit()
    db.refresh(sim)

    return EmailDisplay(
        simulation_id=sim.id,
        subject=sim.email_subject,
        body=sim.email_body,
        sender=sim.sender,
    )


@router.post("/action", response_model=SimulationOut)
def submit_action(
    action_data: SimulationAction,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Submit user's action on a simulation email"""
    sim = db.query(Simulation).filter(
        Simulation.id == action_data.simulation_id,
        Simulation.user_id == current_user.id
    ).first()

    if not sim:
        raise HTTPException(status_code=404, detail="Simulation not found")
    if sim.user_action:
        raise HTTPException(status_code=400, detail="Action already submitted")

    valid_actions = ["clicked", "reported", "ignored"]
    if action_data.action not in valid_actions:
        raise HTTPException(status_code=400, detail=f"Action must be one of: {valid_actions}")

    # Run AI analysis
    analysis = analyze_email(sim.email_subject, sim.email_body, sim.sender)

    # Calculate risk delta
    delta = calculate_risk_delta(
        is_phishing=sim.is_phishing,
        user_action=action_data.action,
        ai_confidence=analysis["confidence"]
    )

    # Update simulation
    sim.user_action = action_data.action
    sim.ai_verdict = analysis["is_phishing"]
    sim.ai_confidence = analysis["confidence"]
    sim.risk_indicators = json.dumps(analysis["risk_indicators"])
    sim.risk_delta = delta

    # Update user stats
    current_user.total_simulations += 1
    current_user.risk_score = clamp_risk_score(current_user.risk_score + delta)

    if sim.is_phishing:
        if action_data.action == "reported":
            current_user.phishing_caught += 1
        elif action_data.action == "clicked":
            current_user.phishing_missed += 1
    
    db.commit()
    db.refresh(sim)
    return sim


@router.get("/analyze")
def analyze_custom_email(
    subject: str,
    body: str,
    sender: str,
    current_user: User = Depends(get_current_user)
):
    """Analyze a custom email for phishing indicators"""
    result = analyze_email(subject, body, sender)
    return result
