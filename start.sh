#!/bin/bash
echo "============================================================"
echo " Starting SLN College Digital Campus..."
echo "============================================================"
echo " Backend:  http://localhost:5000"
echo " Frontend: http://localhost:5173"
echo "============================================================"

# Start backend in background
echo "Starting Backend..."
cd backend && npm run dev &
BACKEND_PID=$!
cd ..

sleep 3

# Start frontend
echo "Starting Frontend..."
cd frontend && npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Both servers running!"
echo "   Backend PID:  $BACKEND_PID"
echo "   Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait and cleanup on exit
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
