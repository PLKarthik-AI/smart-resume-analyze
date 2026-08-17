@echo off
setlocal
cd /d "%~dp0"
echo ==============================================
echo Smart Resume Builder - Setup and Start
echo ==============================================
if not exist "client\node_modules" (
  echo Installing frontend dependencies...
  call npm --prefix client install
  if errorlevel 1 goto :error
)
if not exist "server\node_modules" (
  echo Installing backend dependencies...
  call npm --prefix server install
  if errorlevel 1 goto :error
)
if not exist "node_modules" (
  echo Installing root dependencies...
  call npm install
  if errorlevel 1 goto :error
)
echo.
echo Starting frontend and backend...
call npm run dev
exit /b 0
:error
echo.
echo Installation failed. Check the npm error above.
pause
exit /b 1
