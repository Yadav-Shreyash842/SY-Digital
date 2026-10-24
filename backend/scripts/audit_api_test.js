const http = require('http');

function request(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, headers: res.headers, data: data ? JSON.parse(data) : null, raw: data });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, data: null, raw: data });
        }
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('=== RUNNING COMPREHENSIVE BACKEND API AUDIT SUITE ===\n');
  let passed = 0;
  let failed = 0;

  function assert(name, condition, details = '') {
    if (condition) {
      console.log(`[PASS] ${name}`);
      passed++;
    } else {
      console.error(`[FAIL] ${name} - ${details}`);
      failed++;
    }
  }

  try {
    // 1. Health check
    const health = await request({ host: '127.0.0.1', port: 3000, path: '/health', method: 'GET' });
    assert('Health Check (GET /health)', health.status === 200 && health.data?.status === 'OK', JSON.stringify(health.data));

    // 2. Security Headers
    assert('Security Header X-Content-Type-Options', health.headers['x-content-type-options'] === 'nosniff', health.headers['x-content-type-options']);
    assert('Security Header Cross-Origin-Resource-Policy', health.headers['cross-origin-resource-policy'] === 'cross-origin', health.headers['cross-origin-resource-policy']);

    // 3. CORS Preflight
    const cors = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/services/featured',
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:5173',
        'Access-Control-Request-Method': 'GET',
      }
    });
    assert('CORS Preflight on Allowed Origin', cors.headers['access-control-allow-origin'] === 'http://localhost:5173', cors.headers['access-control-allow-origin']);

    // 4. Featured Services
    const services = await request({ host: '127.0.0.1', port: 3000, path: '/api/services/featured', method: 'GET' });
    assert('Featured Services (GET /api/services/featured)', services.status === 200 && (services.data?.success === true || Array.isArray(services.data?.data)), `Status ${services.status}`);

    // 5. Featured Projects
    const projects = await request({ host: '127.0.0.1', port: 3000, path: '/api/projects/featured', method: 'GET' });
    assert('Featured Projects (GET /api/projects/featured)', projects.status === 200 && (projects.data?.success === true || Array.isArray(projects.data?.data)), `Status ${projects.status}`);

    // 6. Featured Reviews
    const reviews = await request({ host: '127.0.0.1', port: 3000, path: '/api/reviews/featured', method: 'GET' });
    assert('Featured Reviews (GET /api/reviews/featured)', reviews.status === 200 && (reviews.data?.success === true || Array.isArray(reviews.data?.data)), `Status ${reviews.status}`);

    // 7. Track Page View
    const track = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/track/page-view',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { path: '/test-page', sessionId: 'test-session-123' });
    assert('Track Page View (POST /api/track/page-view)', track.status === 200 && track.data?.success === true, `Status ${track.status}`);

    // 8. Auth Login with Invalid Credentials
    const badLogin = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'nonexistent@sydigital.test', password: 'WrongPassword123!' });
    assert('Auth Login Invalid Credentials (POST /api/auth/login)', badLogin.status === 401, `Status ${badLogin.status}`);

    // 9. Auth Login Validation (Missing Fields)
    const emptyLogin = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {});
    assert('Auth Login Validation (empty body returns 400 or 422)', [400, 422].includes(emptyLogin.status), `Status ${emptyLogin.status}`);

    // 10. Admin Protection Guard
    const adminUsers = await request({ host: '127.0.0.1', port: 3000, path: '/api/users', method: 'GET' });
    assert('Admin Protection (GET /api/users without token returns 401)', adminUsers.status === 401, `Status ${adminUsers.status}`);

    // 11. Client Protection Guard
    const clientDash = await request({ host: '127.0.0.1', port: 3000, path: '/api/client/dashboard', method: 'GET' });
    assert('Client Protection (GET /api/client/dashboard without token returns 401)', clientDash.status === 401, `Status ${clientDash.status}`);

    // 12. Public Message Validation (Missing Name & Message)
    const invalidMsg = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/messages',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'invalid-email-address' });
    assert('Public Message Validation (POST /api/messages returns 400 or 422 on invalid data)', [400, 422].includes(invalidMsg.status), `Status ${invalidMsg.status}`);

    // 13. Public Meeting Validation (Missing required fields)
    const invalidMeeting = await request({
      host: '127.0.0.1',
      port: 3000,
      path: '/api/meetings',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {});
    assert('Public Meeting Validation (POST /api/meetings returns 400 or 422 on empty data)', [400, 422].includes(invalidMeeting.status), `Status ${invalidMeeting.status}`);

    console.log(`\n=== SUITE SUMMARY: ${passed} PASSED, ${failed} FAILED ===`);
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('Test Suite encountered fatal error:', err);
    process.exit(1);
  }
}

runTests();
