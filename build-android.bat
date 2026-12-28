@echo off
rem Builds the Android APK into tauri\dist without modifying src, next to it data.pkr (the game: the app downloads it
rem from the release the first time it opens) and the release zips: PokeRivals-Android.zip (only the APK) and
rem PokeRivals-Data.zip (only data.pkr), replaced if they exist. --no-zip skips the zips. The APK is only built again
rem if something of its own changed (Rust, tauri.conf.json, the version, tauri\loader, icons, android.py), and data.pkr
rem only if src changed. --force makes everything again.
rem What Android needs (Java 17, SDK, NDK, Rust targets, Tauri command line) is installed by tauri\android.py,
rem which also signs the APK with the game's own key (kept in tauri\android-tools\key: keep a copy).
rem Use --no-minify to keep the JS, CSS and JSON unminified (--sin-minificar is the old name, still accepted): that
rem build goes to tauri\dist\unminified.
rem --binary-only builds only the APK (no check, copy or data.pkr); --data-only makes only data.pkr and its zip.
rem Before building, tauri\check.py checks the source. --browser also starts the game in a browser (needs Playwright).
rem --verbose shows every step of the APK build (to see why it fails: it prints a lot).
rem Only one build at a time: if another one is running, it says so and stops.
setlocal
set "OPCION="
set "SALIDA=PokeRivals.apk"
set "DESTINO=dist"
set "ZIP=PokeRivals-Android.zip"
set "ZIP_DATOS=PokeRivals-Data.zip"
set "CON_ZIP=1"
set "SIN_MINIFICAR="
set "FORZAR="
set "VERBOSO="
set "CHECK_ARGS="
set "USO_INCORRECTO="
set "SOLO="
for %%A in (%*) do (
  if "%%~A"=="--no-minify" (set "SIN_MINIFICAR=1") else if "%%~A"=="--sin-minificar" (set "SIN_MINIFICAR=1") else if "%%~A"=="--browser" (set "CHECK_ARGS=--browser") else if "%%~A"=="--no-zip" (set "CON_ZIP=") else if "%%~A"=="--force" (set "FORZAR=--force") else if "%%~A"=="--verbose" (set "VERBOSO=--verbose") else if "%%~A"=="--binary-only" (set "SOLO=binary") else if "%%~A"=="--data-only" (set "SOLO=data") else set "USO_INCORRECTO=1"
)
if defined USO_INCORRECTO (
  echo Usage: build-android.bat [--no-minify] [--browser] [--no-zip] [--force] [--verbose] [--binary-only ^| --data-only]
  pause
  exit /b 1
)
if defined SIN_MINIFICAR (
  rem --no-minify is also the flag of tauri\prepare-build.py
  set "OPCION=--no-minify"
  set "SALIDA=PokeRivals-unminified.apk"
  set "DESTINO=dist\unminified"
  set "ZIP=PokeRivals-Android-unminified.zip"
  set "ZIP_DATOS=PokeRivals-Data-unminified.zip"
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

rem Only one build at a time: from here on, every way out goes through --restore, which lets the next one start
call %PYTHON% "%~dp0tauri\prepare-build.py" --start "%~nx0" || (pause & exit /b 1)

if "%SOLO%"=="binary" goto :solo_programa

echo Checking the source...
call %PYTHON% "%~dp0tauri\check.py" %CHECK_ARGS% || (call %PYTHON% "%~dp0tauri\prepare-build.py" --restore & echo The source check failed: fix the problems above before building. & pause & exit /b 1)

echo Preparing the site copy...
call %PYTHON% "%~dp0tauri\prepare-build.py" %OPCION% %FORZAR% || (call %PYTHON% "%~dp0tauri\prepare-build.py" --restore & echo Could not prepare the copy. & pause & exit /b 1)

echo Checking the prepared site...
call %PYTHON% "%~dp0tauri\check.py" --prebuild %CHECK_ARGS%
if errorlevel 1 (
  call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
  echo The prepared site check failed: fix the problems above before building.
  pause
  exit /b 1
)

echo Packing the game into data.pkr...
set "ZIP_DATOS_ARG="
if defined CON_ZIP set "ZIP_DATOS_ARG=%ZIP_DATOS%"
call %PYTHON% "%~dp0tauri\prepare-build.py" %FORZAR% --pack "%DESTINO%" %ZIP_DATOS_ARG%
if errorlevel 1 (
  call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
  echo Could not create data.pkr.
  pause
  exit /b 1
)
if "%SOLO%"=="data" goto :solo_datos
goto :programa

:solo_programa
rem Only the program: it carries tauri\loader, the game is not checked, copied nor packed
call %PYTHON% "%~dp0tauri\prepare-build.py" --loader || (call %PYTHON% "%~dp0tauri\prepare-build.py" --restore & echo Could not point tauri.conf.json to tauri\loader. & pause & exit /b 1)

:programa

echo Building PokeRivals for Android...
set "ZIP_ARG="
if defined CON_ZIP set "ZIP_ARG=%ZIP%"
call %PYTHON% "%~dp0tauri\android.py" %FORZAR% %VERBOSO% "%DESTINO%" "%SALIDA%" %ZIP_ARG%
set "ERR=%ERRORLEVEL%"
call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
set "RESTORE_ERR=%ERRORLEVEL%"
if not "%RESTORE_ERR%"=="0" (
  echo Could not restore tauri.conf.json.
  pause
  exit /b %RESTORE_ERR%
)
if not "%ERR%"=="0" (
  echo The Android build failed. Check the error above.
  pause
  exit /b %ERR%
)
echo The app downloads data.pkr (the game) the first time it opens. Saved games are stored inside the app.
pause
exit /b 0

:solo_datos
call %PYTHON% "%~dp0tauri\prepare-build.py" --restore
echo Done (only the game): %~dp0tauri\%DESTINO%\data.pkr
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
