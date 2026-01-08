@echo off
echo Starting server keep-alive script (Python version)...
echo This will ping your website every 10 minutes to keep it awake.
echo.

REM Set your website URL here
set WEBSITE_URL=https://nexusclub.live

REM Set interval in minutes (default 10)
set INTERVAL_MINUTES=10

echo Website URL: %WEBSITE_URL%
echo Ping Interval: %INTERVAL_MINUTES% minutes
echo.

python keep_alive.py

pause