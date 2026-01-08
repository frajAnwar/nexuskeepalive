const https = require('https');
const http = require('http');
const { URL } = require('url');

// Test function to ping a website
function testPing(websiteUrl) {
    return new Promise((resolve, reject) => {
        const url = new URL(websiteUrl);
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
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                resolve({ statusCode: res.statusCode, data: data.substring(0, 100) + '...' });
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.setTimeout(10000, () => { // 10 second timeout
            req.destroy();
            reject(new Error('Request timed out'));
        });

        req.end();
    });
}

// Test the script with a known website
async function runTest() {
    console.log('Testing the ping functionality...');
    
    try {
        // Test with a reliable website first
        console.log('Testing with httpbin.org...');
        const result = await testPing('https://httpbin.org/get');
        console.log(`✓ Test successful - Status: ${result.statusCode}`);
        console.log('');
        
        console.log('To test with your website:');
        console.log('1. The WEBSITE_URL in keep_alive.js is already set to your website: https://nexusclub.live');
        console.log('2. Run "node keep_alive.js" to start the keep-alive script');
        console.log('3. The script will ping your website every 10 minutes by default');
        console.log('');
        console.log('For continuous operation, consider using PM2:');
        console.log('  npm install -g pm2');
        console.log('  pm2 start keep_alive.js --name "keep-alive"');
        console.log('');
        console.log('Your keep-alive solution is ready to use!');
    } catch (error) {
        console.error('✗ Test failed:', error.message);
    }
}

runTest();