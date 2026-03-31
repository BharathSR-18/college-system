@echo off
echo ============================================================
echo  Seeding Demo Data for SLN College System
echo ============================================================
echo.
echo  This will create:
echo  - Admin: principal@slnpucollege.edu.in
echo  - Staff: nagaraj@slnpucollege.edu.in, savitha@slnpucollege.edu.in, ravi@slnpucollege.edu.in
echo  - Students: 8 demo students (1st and 2nd PUC)
echo  - Parent: parent@slnpucollege.edu.in
echo  - Sample announcements and learning materials
echo.
cd backend
node scripts/seed.js
cd ..
echo.
pause
