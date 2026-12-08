@echo off
rem Builds the Windows exe into tauri\dist without modifying src.
rem Use --no-minify to keep the JS, CSS and JSON unminified (--sin-minificar is the old name, still accepted).
rem Before building, tauri\check.py checks the source. --browser also starts the game in a browser (needs Playwright).
setlocal
set "OPCION="
set "SALIDA=PokeRivals.exe"
set "SIN_MINIFICAR="
set "CHECK_ARGS="
set "USO_INCORRECTO="
for %%A in (%*) do (
  if "%%~A"=="--no-minify" (set "SIN_MINIFICAR=1") else if "%%~A"=="--sin-minificar" (set "SIN_MINIFICAR=1") else if "%%~A"=="--browser" (set "CHECK_ARGS=--browser") else set "USO_INCORRECTO=1"
)
if defined USO_INCORRECTO (
  echo Usage: build.bat [--no-minify] [--browser]
  pause
  exit /b 1
)
if defined SIN_MINIFICAR (
  rem --no-minify is also the flag of tauri\prepare-build.py
  set "OPCION=--no-minify"
  set "SALIDA=PokeRivals-unminified.exe"
)
if not exist "%~dp0tauri\prepare-build.py" (
  echo The local Tauri folder or its preparation script was not found.
  pause
  exit /b 1
)
cd /d "%~dp0tauri"
if errorlevel 1 (
  echo Could not open the local Tauri folder.
  pause
  exit /b 1
)

set "PYTHON="
where python >nul 2>nul && call python -c "import sys; sys.exit(0 if sys.version_info >= (3, 8) else 1)" >nul 2>nul && set "PYTHON=python"
if not defined PYTHON (
  where py >nul 2>nul && call py -3 -c "import sys; sys.exit(0 if sys.version_info >= (3, 8) else 1)" >nul 2>nul && set "PYTHON=py -3"
)
if not defined PYTHON (
  echo Python 3.8 or later was not found. Install it and add it to the PATH.
  pause
  exit /b 1
)
where cargo >nul 2>nul || set "PATH=%USERPROFILE%\.cargo\bin;%PATH%"
where cargo >nul 2>nul || (echo cargo was not found. Install Rust from https://rustup.rs & pause & exit /b 1)
call cargo --version >nul 2>nul || (echo cargo does not work. Check the Rust installation. & pause & exit /b 1)
where rustc >nul 2>nul || (echo rustc was not found. Install the Rust toolchain. & pause & exit /b 1)
call rustc --version >nul 2>nul || (echo Rust has no compiler configured. Check the Rust installation. & pause & exit /b 1)

rem Libraries the build needs: minifier (jsbeautifier, rcssmin), syntax check (tree-sitter)
rem and, with --browser, Playwright. Missing ones are installed automatically.
set "PAQUETES=jsbeautifier==2.0.3 rcssmin==1.3.0 tree-sitter tree-sitter-javascript"
set "PRUEBA=import jsbeautifier, rcssmin, tree_sitter, tree_sitter_javascript; from jsbeautifier.javascript.tokenizer import TOKEN, Tokenizer"
if defined CHECK_ARGS (
  set "PAQUETES=%PAQUETES% playwright"
  set "PRUEBA=%PRUEBA%; import playwright"
)
call %PYTHON% -c "%PRUEBA%" >nul 2>nul
if errorlevel 1 call :dependencias
if errorlevel 1 (pause & exit /b 1)

echo Checking the source...
call %PYTHON% "%~dp0tauri\check.py" %CHECK_ARGS% || (echo The source check failed: fix the problems above before building. & pause & exit /b 1)

echo Preparing the site copy...
call %PYTHON% "%~dp0tauri\prepare-build.py" %OPCION% || (echo Could not prepare the copy. & pause & exit /b 1)

echo Checking the prepared site...
call %PYTHON% "%~dp0tauri\check.py" --prebuild %CHECK_ARGS%
if errorlevel 1 (
  call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
  echo The prepared site check failed: fix the problems above before building.
  pause
  exit /b 1
)

echo Building PokeRivals...
call cargo build --release
set "ERR=%ERRORLEVEL%"
call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
set "RESTORE_ERR=%ERRORLEVEL%"
if not "%RESTORE_ERR%"=="0" (
  echo Could not restore tauri.conf.json.
  pause
  exit /b %RESTORE_ERR%
)
if not "%ERR%"=="0" (
  echo The build failed.
  echo Check the error above and the C++ tools for Windows that Tauri requires.
  pause
  exit /b %ERR%
)

if not exist dist mkdir dist
copy /y "target\release\pokerivals.exe" "dist\%SALIDA%" >nul || (echo Could not copy the executable to dist. & pause & exit /b 1)
echo Done: %~dp0tauri\dist\%SALIDA%
echo Saved games are stored in the "save" folder next to the exe.
pause
exit /b 0

:dependencias
echo Python libraries are missing. They will be installed automatically.
set "PIP_USUARIO=--user"
call %PYTHON% -c "import sys; sys.exit(0 if sys.prefix != sys.base_prefix else 1)" >nul 2>nul
if not errorlevel 1 set "PIP_USUARIO="
call %PYTHON% -m pip --version >nul 2>nul
if errorlevel 1 (
  echo Preparing pip...
  call %PYTHON% -m ensurepip %PIP_USUARIO%
  if errorlevel 1 (
    echo Could not prepare pip. Check the Python installation.
    exit /b 1
  )
)
echo Installing: %PAQUETES%
call %PYTHON% -m pip install %PIP_USUARIO% %PAQUETES%
if errorlevel 1 (
  echo Could not install the libraries. Check the connection and the error above.
  exit /b 1
)
call %PYTHON% -c "%PRUEBA%"
if errorlevel 1 (
  echo The installed libraries cannot be loaded with this Python.
  exit /b 1
)
exit /b 0
