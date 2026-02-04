// app.test.js
const request = require('supertest');
const app = require('./app');

describe('POST /v1/login/', () => {
    it('should return a successful login response', async () => {
        const response = await request(app)
            .post('/v1/login/')
            .send({
                username: 'test',
                password: 'test'
            });

        expect(response.status).toBe(200);

        expect(response.body).toMatchObject({
            status: 'Login Success',
            tokens: {
                accessToken: expect.any(String),
                refreshToken: expect.any(String),
            },
            details: expect.any(Object),
        });
    });
});
