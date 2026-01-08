import requests
import time
import os
from datetime import datetime

# Configuration - Replace with your website URL
WEBSITE_URL = os.environ.get('WEBSITE_URL', 'https://nexusclub.live')
INTERVAL_MINUTES = int(os.environ.get('INTERVAL_MINUTES', 10))  # Ping every 10 minutes

def ping_website():
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (compatible; Keep-Alive-Script/1.0)',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        }
        response = requests.get(WEBSITE_URL, headers=headers, timeout=10)
        print(f"Ping successful: {datetime.now().isoformat()} - Status: {response.status_code}")
        return True
    except requests.exceptions.RequestException as e:
        print(f"Ping failed: {datetime.now().isoformat()} - Error: {str(e)}")
        return False

def start_keep_alive():
    print(f"Starting keep-alive pings to: {WEBSITE_URL}")
    print(f"Interval: {INTERVAL_MINUTES} minutes")
    
    # Ping immediately when starting
    ping_website()
    
    # Then ping at the specified interval
    while True:
        time.sleep(INTERVAL_MINUTES * 60)  # Convert minutes to seconds
        ping_website()

if __name__ == "__main__":
    start_keep_alive()