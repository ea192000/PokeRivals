@echo off
setlocal
set "PYTHON="
where python >nul 2>nul && call python -c "import sys, http.server; sys.exit(0 if sys.version_info >= (3, 7) else 1)" >nul 2>nul && set "PYTHON=python"
if not defined PYTHON (
  where py >nul 2>nul && call py -3 -c "import sys, http.server; sys.exit(0 if sys.version_info >= (3, 7) else 1)" >nul 2>nul && set "PYTHON=py -3"
)
if not defined PYTHON (
  echo Python 3.7 or later with the standard library was not found. Install it and add it to the PATH.
  pause
  exit /b 1
)
call %PYTHON% -B "%~dp0tauri\serve.py" %*
if errorlevel 1 (
  echo The server could not be started. Check the error above.
  pause
  exit /b 1
)
exit /b 0
