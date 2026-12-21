@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Convert Images to WebP

where python >nul 2>nul
if errorlevel 1 goto nopython

set "TARGET=%~1"
if "%TARGET%"=="" (
  if exist "%~dp0images" (
    set "TARGET=%~dp0images"
  ) else if exist "%~dp0public\images" (
    set "TARGET=%~dp0public\images"
  ) else (
    goto nofolder
  )
)

if not exist "%TARGET%" goto nofolder

echo ============================================================
echo  Convert images to WebP, then delete non-WebP files
echo ============================================================
echo Target folder: %TARGET%
echo.

python "%~dp0scripts\convert_images_to_webp.py" "%TARGET%"
if errorlevel 1 goto fail

echo.
echo All done. Press any key to close.
pause >nul
exit /b 0

:nopython
echo ERROR: Python is not installed or not in PATH.
echo Install Python from https://www.python.org/ and try again.
pause
exit /b 1

:nofolder
echo ERROR: No "images" folder found.
echo Put this .bat next to an "images" folder, or drag a folder onto it.
pause
exit /b 1

:fail
echo.
echo Something failed. See the messages above.
pause
exit /b 1