#!/bin/bash
# PhishGuard AI - Quick Start Script

echo "🛡️  PhishGuard AI Startup"
echo "=========================="

# Backend setup
echo ""
echo "📦 Setting up backend..."
cd backend
pip install -r requirements.txt -q
echo "✅ Backend dependencies installed"

# Start backend in background
echo "🚀 Starting FastAPI backend on http://localhost:8000"
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
echo "   Backend PID: $BACKEND_PID"

# Frontend setup
echo ""
echo "📦 Setting up frontend..."
cd ../frontend
npm install --silent
echo "✅ Frontend dependencies installed"

echo "🚀 Starting React frontend on http://localhost:3000"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "=========================="
echo "✅ PhishGuard AI is running!"
echo ""
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:8000"
echo "  API Docs: http://localhost:8000/docs"
echo ""
echo "💡 First registered user becomes admin"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait and cleanup
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo 'Servers stopped.'" INT
wait
