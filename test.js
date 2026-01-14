const http = require('http'); 
console.log('Testing L910 Framework...\n'); 
const tests = [
  { name: 'GET /laboratories', path: '/laboratories' },
  { name: 'POST /laboratories', path: '/laboratories', method: 'POST' },
  { name: 'GET /experiments', path: '/experiments' },
  { name: 'POST /experiments', path: '/experiments', method: 'POST' },

  { name: 'GET /philosophers', path: '/philosophers' },
  { name: 'POST /philosophers', path: '/philosophers', method: 'POST' },
  
  { name: 'GET /books', path: '/books' },
  { name: 'POST /books', path: '/books', method: 'POST' }
]; 
let completed = 0; 
tests.forEach(test => {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: test.path,
    method: test.method || 'GET',
    headers: {}
  }; 
  if (test.method === 'POST') {
    options.headers['Content-Type'] = 'application/json';
  } 
  const req = http.request(options, (res) => {
    console.log(`${test.name}: ${res.statusCode} ${res.statusCode >= 200 && res.statusCode < 300 ? 'OK' : 'FAIL'}`);
    completed++; 
    if (completed === tests.length) {
      console.log('\nAll tests completed!');
      process.exit(0);
    }
  }); 
  req.on('error', (error) => {
    console.log(`${test.name}: ERROR - ${error.message}`);
    completed++;
  }); 
  if (test.method === 'POST') {
    req.write(JSON.stringify({ test: true }));
  } 
  req.end();
});