const request = require('supertest');
const app = require('../app');

describe('CVE Test Application', () => {
  test('GET / should return home page', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);
    
    expect(response.text).toContain('CVE Test Application');
  });

  test('GET /api/merge should demonstrate lodash vulnerability', async () => {
    const response = await request(app)
      .get('/api/merge?test=value')
      .expect(200);
    
    expect(response.body.message).toContain('lodash');
    expect(response.body.vulnerability).toContain('CVE-2019-10744');
  });

  test('GET /api/fetch should demonstrate axios vulnerability', async () => {
    const response = await request(app)
      .get('/api/fetch')
      .expect(200);
    
    expect(response.body.message).toContain('axios');
    expect(response.body.vulnerability).toContain('CVE-2020-28168');
  });

  test('POST /api/login should demonstrate JWT vulnerability', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'admin', password: 'password' })
      .expect(200);
    
    expect(response.body.message).toContain('JWT');
    expect(response.body.vulnerability).toContain('CVE-2022-23529');
    expect(response.body.token).toBeDefined();
  });

  test('POST /api/hash should demonstrate bcrypt vulnerability', async () => {
    const response = await request(app)
      .post('/api/hash')
      .send({ password: 'testpassword' })
      .expect(200);
    
    expect(response.body.message).toContain('bcrypt');
    expect(response.body.vulnerability).toContain('CVE-2020-28481');
    expect(response.body.hash).toBeDefined();
  });

  test('GET /api/parse should demonstrate minimist vulnerability', async () => {
    const response = await request(app)
      .get('/api/parse?args=--test value')
      .expect(200);
    
    expect(response.body.message).toContain('minimist');
    expect(response.body.vulnerability).toContain('CVE-2020-7598');
  });

  test('GET /api/serialize should demonstrate serialize-javascript vulnerability', async () => {
    const response = await request(app)
      .get('/api/serialize?data={"test":"value"}')
      .expect(200);
    
    expect(response.body.message).toContain('serialize-javascript');
    expect(response.body.vulnerability).toContain('CVE-2019-16769');
  });

  test('GET /nonexistent should return 404', async () => {
    const response = await request(app)
      .get('/nonexistent')
      .expect(404);
    
    expect(response.body.error).toBe('Route not found');
  });
});
