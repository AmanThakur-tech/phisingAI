# 🛡️ PhishGuard AI

A full-stack cybersecurity training platform for phishing awareness, featuring AI-based email analysis, risk scoring, and gamified leaderboards.

---

## 🗂️ Project Structure

```
phishguard/
├── backend/
│   ├── main.py                    # FastAPI app entry point
│   ├── database.py                # SQLite + SQLAlchemy config
│   ├── requirements.txt           # Python dependencies
│   ├── models/
│   │   └── models.py             # ORM models (User, Simulation, EmailTemplate)
│   ├── schemas/
│   │   └── schemas.py            # Pydantic request/response schemas
│   ├── routers/
│   │   ├── auth.py               # /api/auth — register, login
│   │   ├── users.py              # /api/users — profile, simulations
│   │   ├── simulations.py        # /api/simulations — start, submit action
│   │   ├── leaderboard.py        # /api/leaderboard — rankings
│   │   └── admin.py              # /api/admin — admin controls
│   ├── utils/
│   │   └── security.py           # JWT, bcrypt, auth dependencies
│   └── ml/
│       ├── detector.py           # AI phishing detection engine
│       └── email_templates.py    # 8 seeded email templates
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx              # Entry point + global styles
│       ├── App.jsx               # Root with routing logic
│       ├── context/
│       │   └── AuthContext.jsx   # Auth state management
│       ├── utils/
│       │   └── api.js            # API client (all endpoints)
│       ├── components/
│       │   ├── Layout.jsx        # Sidebar navigation shell
│       │   └── RiskGauge.jsx     # Canvas-based risk gauge
│       └── pages/
│           ├── AuthPage.jsx      # Login / Register
│           ├── Dashboard.jsx     # Risk gauge + stats + history
│           ├── SimulationPage.jsx # 3-phase email simulation
│           ├── LeaderboardPage.jsx # Global rankings table
│           └── AdminPage.jsx     # Admin stats + user mgmt
│
├── start.sh                      # Quick start script
└── README.md
```

---

## ⚡ Quick Start

### Option 1: Start Script
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend** (new terminal):
```bash
cd frontend
npm install
npm run dev
```

Then open: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | None | Register new user |
| POST | `/api/auth/login` | None | Login, get JWT |
| GET | `/api/users/me` | User | Current user profile |
| GET | `/api/users/me/simulations` | User | Simulation history |
| POST | `/api/simulations/start` | User | Start simulation, get email |
| POST | `/api/simulations/action` | User | Submit clicked/reported/ignored |
| GET | `/api/simulations/analyze` | User | Analyze custom email |
| GET | `/api/leaderboard/` | User | Rankings |
| GET | `/api/admin/stats` | Admin | Platform statistics |
| GET | `/api/admin/users` | Admin | All users |
| PATCH | `/api/admin/users/{id}` | Admin | Update user (role/status) |
| DELETE | `/api/admin/users/{id}` | Admin | Delete user |

**Swagger UI:** http://localhost:8000/docs

---

## 🔐 Security Features

| Feature | Implementation |
|---------|---------------|
| Password hashing | bcrypt via passlib |
| Authentication | JWT (HS256), 24hr expiry |
| Authorization | OAuth2 Bearer + role checks |
| Role-based access | `get_current_user` + `require_admin` deps |
| Input validation | Pydantic schemas |

---

## 🤖 AI Phishing Detection

The `ml/detector.py` engine uses rule-based + heuristic analysis:

**Phishing Indicators Detected:**
- Urgent/threatening language
- Credential harvesting attempts
- Suspicious/obfuscated links (IP-based, URL shorteners, `.tk/.xyz` domains)
- Spoofed sender addresses
- Grammar anomalies & excessive caps
- Financial baiting tactics
- Brand/authority impersonation

**Risk Scoring Logic:**
- Each category has a weighted score
- Trust signals reduce score (personalized greetings, professional closings)
- Decision threshold at 35% phishing probability
- User risk score updated after each simulation based on accuracy

---

## 🗃️ Database Models

### User
```
id, username, email, hashed_password, role, is_active,
risk_score, total_simulations, phishing_caught, phishing_missed
```

### Simulation
```
id, user_id, email_subject, email_body, sender, is_phishing,
user_action, ai_verdict, ai_confidence, risk_indicators, risk_delta
```

### EmailTemplate
```
id, subject, body, sender, is_phishing, difficulty, category
```

---

## 🎮 User Flow

1. **Register** → First user becomes admin
2. **Login** → JWT stored in localStorage
3. **Dashboard** → View risk gauge + simulation history
4. **Simulation** → Receive random email, choose action
5. **AI Analysis** → System detects phishing indicators
6. **Risk Update** → Score adjusts based on correctness
7. **Leaderboard** → Compete with other users (lower risk = better)

---

## 👤 Role System

| Feature | User | Admin |
|---------|------|-------|
| Run simulations | ✅ | ✅ |
| View dashboard | ✅ | ✅ |
| Leaderboard | ✅ | ✅ |
| Admin panel | ❌ | ✅ |
| Manage users | ❌ | ✅ |
| View stats | ❌ | ✅ |

> **Note:** First registered account auto-gets admin role.

---

## 🧪 Email Template Categories

| Category | Difficulty | Phishing |
|----------|-----------|---------|
| PayPal suspension | Easy | ✅ |
| Amazon shipment | Easy | ❌ |
| Microsoft security | Medium | ✅ |
| Netflix renewal | Easy | ❌ |
| Lottery scam | Easy | ✅ |
| IT password reset | Hard | ✅ |
| Meeting reminder | Medium | ❌ |
| USPS delivery | Medium | ✅ |

---

## 🔧 Configuration

Edit `backend/utils/security.py` to change:
- `SECRET_KEY` — JWT signing key (use env var in production)
- `ACCESS_TOKEN_EXPIRE_MINUTES` — Token expiry
- `ALGORITHM` — JWT algorithm

---

## 🚀 Production Notes

1. Replace `SECRET_KEY` with an environment variable
2. Use PostgreSQL instead of SQLite
3. Add HTTPS/TLS termination
4. Set proper CORS origins
5. Run behind gunicorn: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`
