// server/verify_endpoints.js
const http = require('http');

function post(path, body) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(body);
    const port = process.env.PORT || 3000;
    const req = http.request(
      {
        hostname: 'localhost',
        port: port,
        path: path,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            resolve({
              statusCode: res.statusCode,
              body: JSON.parse(data),
            });
          } catch (e) {
            resolve({
              statusCode: res.statusCode,
              rawBody: data,
            });
          }
        });
      }
    );

    req.on('error', (e) => {
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING QR TOKEN API ENDPOINT TESTS ---');

  // Test Case 1: Valid QR Generation
  console.log('\nTest Case 1: Generate Valid QR');
  const now = Math.floor(Date.now() / 1000);
  const genRes = await post('/api/token/create', {
    memberId: 'AB123456789XY',
    deviceId: 2,
    validity: 60,
    issuedAt: now,
  });

  console.log('Generate Status:', genRes.statusCode);
  console.log('Token Length:', genRes.body.length);
  console.log('Token:', genRes.body.token);

  if (genRes.statusCode !== 200) {
    console.error('Failed to generate token');
    return;
  }

  // Test Case 2: Validate the generated QR
  console.log('\nTest Case 2: Validate QR (Expect VALID)');
  const valRes1 = await post('/api/token/validate', {
    token: genRes.body.token,
  });
  console.log('Validation Status:', valRes1.statusCode);
  console.log('Validation Response:', valRes1.body);

  // Test Case 3: Replay test
  console.log('\nTest Case 3: Validate QR again (Expect Replay Detected)');
  const valRes2 = await post('/api/token/validate', {
    token: genRes.body.token,
  });
  console.log('Validation Response:', valRes2.body);

  // Test Case 4: Expired QR
  console.log('\nTest Case 4: Expired QR');
  const genExpired = await post('/api/token/create', {
    memberId: 'AB123456789XY',
    deviceId: 2,
    validity: 60,
    issuedAt: now - 300, // 5 minutes ago
  });
  const valExpired = await post('/api/token/validate', {
    token: genExpired.body.token,
  });
  console.log('Validation Response (Expired):', valExpired.body);

  // Test Case 5: Future QR
  console.log('\nTest Case 5: Future QR');
  const genFuture = await post('/api/token/create', {
    memberId: 'AB123456789XY',
    deviceId: 2,
    validity: 60,
    issuedAt: now + 300, // 5 minutes in future
  });
  const valFuture = await post('/api/token/validate', {
    token: genFuture.body.token,
  });
  console.log('Validation Response (Future):', valFuture.body);

  // Test Case 6: Invalid Signature (Modified Token)
  console.log('\nTest Case 6: Invalid Signature');
  const modifiedToken = genRes.body.token.slice(0, -1) + (genRes.body.token.slice(-1) === 'A' ? 'B' : 'A');
  const valModified = await post('/api/token/validate', {
    token: modifiedToken,
  });
  console.log('Validation Response (Modified):', valModified.body);
}

runTests().catch(console.error);
