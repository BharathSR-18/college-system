#!/bin/bash

echo "============================================================"
echo " SLN College Digital Campus - Setup Script (Linux/Mac)"
echo " Sri Lakshminarasimhaswamy Arts and Commerce PU College"
echo "============================================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not found! Download from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js $(node -v) found"

# Backend setup
echo ""
echo "[2/4] Setting up Backend..."
cd backend
cp .env.example .env
npm install
cd ..

# Frontend setup
echo ""
echo "[3/4] Setting up Frontend..."
cd frontend
cp .env.example .env
npm install
cd ..

# Root
echo ""
echo "[4/4] Installing root dependencies..."
npm install

echo ""
echo "============================================================"
echo " ✅ SETUP COMPLETE!"
echo "============================================================"
echo ""
echo " NEXT STEPS:"
echo " 1. Edit backend/.env  (add MongoDB URI, JWT_SECRET)"
echo "    Get free MongoDB Atlas at: https://cloud.mongodb.com"
echo ""
echo " 2. Run: ./start.sh"
echo " 3. Open: http://localhost:5173"
echo ""
echo " DEMO LOGIN CREDENTIALS:"
echo " Admin:   principal@slnpucollege.edu.in  / Admin@1234"
echo " Staff:   nagaraj@slnpucollege.edu.in   / Staff@1234"
echo " Student: priya@student.in              / Student@1234"
echo " Parent:  parent@slnpucollege.edu.in    / Parent@1234"
echo ""
echo " To seed demo data: ./seed.sh"
echo "============================================================"
