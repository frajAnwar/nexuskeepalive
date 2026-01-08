const https = require('https');
const http = require('http');
const { URL } = require('url');

// Configuration - Replace with your website URL
const WEBSITE_URL = process.env.WEBSITE_URL || 'https://nexusclub.live';
const INTERVAL_MINUTES = process.env.INTERVAL_MINUTES || 10; // Ping every 10 minutes

function pingWebsite() {
    const url = new URL(WEBSITE_URL);
    const options = {
        hostname: url.hostname,
        port: url.port || (url.protocol === 'https:' ? 443 : 80),
        path: url.pathname + url.search,
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; Keep-Alive-Script/1.0)',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Connection': 'close'
        }
    };

    const protocol = url.protocol === 'https:' ? https : http;
    
    const req = protocol.request(options, (res) => {
        console.log(`Ping successful: ${new Date().toISOString()} - Status: ${res.statusCode}`);
        res.on('data', () => {}); // Consume response data
        res.on('end', () => {
            // Connection will close automatically due to 'Connection: close' header
        });
    });

    req.on('error', (error) => {
        console.error(`Ping failed: ${new Date().toISOString()} - Error: ${error.message}`);
    });

    req.setTimeout(10000, () => { // 10 second timeout
        console.error(`Ping timed out: ${new Date().toISOString()}`);
        req.destroy();
    });

    req.end();
}

function startKeepAlive() {
    console.log(`Starting keep-alive pings to: ${WEBSITE_URL}`);
    console.log(`Interval: ${INTERVAL_MINUTES} minutes`);
    
    // Ping immediately when starting
    pingWebsite();
    
    // Then ping at the specified interval
    setInterval(pingWebsite, INTERVAL_MINUTES * 60 * 1000);
}

// Start the keep-alive process
startKeepAlive();

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down keep-alive script...');
    process.exit(0);
});