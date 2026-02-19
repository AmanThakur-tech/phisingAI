import re
import json
from typing import Tuple, List


# Phishing indicator patterns
SUSPICIOUS_PATTERNS = {
    "urgent_language": {
        "patterns": [
            r"\b(urgent|immediately|expire|suspended|verify now|act now|limited time|deadline)\b",
            r"\b(account.*suspend|suspend.*account)\b",
            r"\b(within \d+ hours?|within \d+ days?)\b",
        ],
        "weight": 15,
        "label": "Urgent/threatening language"
    },
    "credential_request": {
        "patterns": [
            r"\b(enter.*password|confirm.*password|verify.*account|update.*payment)\b",
            r"\b(login.*details|banking.*credentials|credit card.*number)\b",
            r"\b(social security|SSN|date of birth.*required)\b",
        ],
        "weight": 25,
        "label": "Requests for sensitive credentials"
    },
    "suspicious_links": {
        "patterns": [
            r"https?://\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}",
            r"(bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly)/\S+",
            r"https?://[^\s]*\.(xyz|tk|ml|ga|cf|gq)/",
            r"click here|click below|visit link",
        ],
        "weight": 20,
        "label": "Suspicious or obfuscated links"
    },
    "spoofed_sender": {
        "patterns": [
            r"@(paypa1|g00gle|amaz0n|micros0ft|app1e|faceb00k)\.",
            r"(noreply|no-reply|donotreply)@(?!legitimate)",
            r"support@(?!known-domain)",
        ],
        "weight": 20,
        "label": "Potentially spoofed sender"
    },
    "grammar_issues": {
        "patterns": [
            r"\b(kindly|revert back|do the needful|please to)\b",
            r"[A-Z]{5,}",  # Excessive caps
            r"!!{2,}|\?\?{2,}",  # Multiple punctuation
        ],
        "weight": 10,
        "label": "Poor grammar or formatting"
    },
    "financial_bait": {
        "patterns": [
            r"\b(you have won|winner|prize|lottery|inheritance|million dollar)\b",
            r"\b(free gift|claim your|congratulations.*select)\b",
            r"\b(bitcoin|crypto|wire transfer|western union)\b",
        ],
        "weight": 18,
        "label": "Financial baiting tactics"
    },
    "impersonation": {
        "patterns": [
            r"\b(IRS|FBI|CIA|Microsoft Support|Apple Support|Google Security)\b",
            r"\b(your bank|your financial institution) (?:has|is)\b",
            r"\b(PayPal|Amazon|Netflix).*account.*issue\b",
        ],
        "weight": 15,
        "label": "Brand/authority impersonation"
    }
}

TRUST_SIGNALS = {
    "personalization": {
        "patterns": [r"Dear [A-Z][a-z]+ [A-Z][a-z]+,"],
        "weight": -10,
        "label": "Personalized greeting"
    },
    "professional_closure": {
        "patterns": [r"(Sincerely|Best regards|Kind regards),?\n\s*[A-Z]"],
        "weight": -5,
        "label": "Professional closing"
    }
}


def analyze_email(subject: str, body: str, sender: str) -> dict:
    """
    Rule-based + heuristic phishing detection engine.
    Returns verdict, confidence, risk indicators, and score.
    """
    full_text = f"{subject} {body} {sender}".lower()
    full_text_original = f"{subject} {body} {sender}"

    triggered_indicators: List[str] = []
    total_weight = 0
    max_possible_weight = sum(v["weight"] for v in SUSPICIOUS_PATTERNS.values())

    # Check phishing patterns
    for category, config in SUSPICIOUS_PATTERNS.items():
        for pattern in config["patterns"]:
            if re.search(pattern, full_text_original, re.IGNORECASE):
                total_weight += config["weight"]
                if config["label"] not in triggered_indicators:
                    triggered_indicators.append(config["label"])
                break  # Only count each category once

    # Apply trust signal deductions
    for category, config in TRUST_SIGNALS.items():
        for pattern in config["patterns"]:
            if re.search(pattern, full_text_original):
                total_weight += config["weight"]  # negative weight
                break

    # Additional heuristics
    # Link count
    links = re.findall(r'https?://\S+', full_text_original)
    if len(links) > 3:
        total_weight += 8
        triggered_indicators.append("Multiple external links")

    # Subject urgency
    if re.search(r'^(URGENT|IMPORTANT|ACTION REQUIRED|FINAL NOTICE)', subject, re.IGNORECASE):
        total_weight += 12
        triggered_indicators.append("Alarming subject line")

    # Normalize score 0-100
    raw_score = max(0, min(total_weight, max_possible_weight))
    phishing_probability = (raw_score / max_possible_weight) * 100

    # Decision threshold
    is_phishing = phishing_probability >= 35
    confidence = min(0.99, abs(phishing_probability - 50) / 50 + 0.5)

    if not triggered_indicators and not is_phishing:
        triggered_indicators.append("No significant phishing indicators detected")

    return {
        "is_phishing": is_phishing,
        "confidence": round(confidence, 2),
        "phishing_probability": round(phishing_probability, 1),
        "risk_indicators": triggered_indicators,
    }


def calculate_risk_delta(
    is_phishing: bool,
    user_action: str,
    ai_confidence: float
) -> float:
    """
    Calculate change in user risk score based on their action.
    Lower risk score = better security posture.
    """
    delta = 0.0

    if is_phishing:
        if user_action == "clicked":
            # Fell for phishing - increase risk
            delta = 8.0 + (ai_confidence * 5)
        elif user_action == "reported":
            # Correctly identified - decrease risk
            delta = -(5.0 + (ai_confidence * 3))
        elif user_action == "ignored":
            # Somewhat better than clicking but still bad
            delta = 2.0
    else:
        if user_action == "clicked":
            # Clicked legitimate email - slightly decrease risk (normal behavior)
            delta = -1.0
        elif user_action == "reported":
            # False positive - slight increase (over-cautious but minor)
            delta = 1.5
        elif user_action == "ignored":
            # Ignored legitimate - neutral
            delta = 0.5

    return round(delta, 2)


def clamp_risk_score(score: float) -> float:
    return round(max(0.0, min(100.0, score)), 1)
