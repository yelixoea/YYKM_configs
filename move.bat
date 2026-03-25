@echo off
setlocal

rem Source directory (trailing backslash)
set "SCRIPT_DIR=%~dp0"

rem Destination directory (relative to parent)
set "DEST=%SCRIPT_DIR%..\yykm_next\plugin\core\src\main\assets\main_http_server"

rem Create destination directory if it does not exist
if not exist "%DEST%" (
    mkdir "%DEST%"
    if errorlevel 1 (
        echo Failed to create destination: "%DEST%"
        endlocal & exit /b 1
    )
)

rem Copy index.html
if exist "%SCRIPT_DIR%index.html" (
    copy /Y "%SCRIPT_DIR%index.html" "%DEST%" >nul
    echo Copied: index.html
) else echo Not found: index.html

rem Copy js directory
if exist "%SCRIPT_DIR%js" (
    robocopy "%SCRIPT_DIR%js" "%DEST%\js" /E /NFL /NDL /NJH /NJS >nul
    echo Copied: js\
) else echo Not found: js directory

rem Copy css directory
if exist "%SCRIPT_DIR%css" (
    robocopy "%SCRIPT_DIR%css" "%DEST%\css" /E /NFL /NDL /NJH /NJS >nul
    echo Copied: css\
) else echo Not found: css directory

echo Done.
endlocal

