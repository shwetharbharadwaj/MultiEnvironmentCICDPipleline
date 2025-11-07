const request = require('supertest');
const app = require('./app');

describe('API Tests', () => {
  afterAll(done => {
    app.close();
    done();//test apo
  });

  test('GET / returns correct message', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Hello from CI/CD Pipeline!');
  });

  test('GET /health returns healthy status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('healthy');
  });
});
