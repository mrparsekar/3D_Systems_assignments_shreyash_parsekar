const http = require('http');

async function testAPI() {
  return new Promise((resolve, reject) => {
    console.log('Testing API endpoint: http://localhost:5000/api/tasks');
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/tasks',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        console.log('✅ Success!');
        console.log('Status:', res.statusCode);
        console.log('Data:', JSON.parse(data));
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Error:', error.message);
      reject(error);
    });

    req.end();
  });
}

testAPI().then(() => process.exit(0)).catch(() => process.exit(1));
