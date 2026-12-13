const request = require('supertest');
const app = require('../src/app');

describe('Node.js Application Tests', () => {

    test('Home API should return success', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.message)
            .toContain('Welcome to my Node.js');
    });

    test('Health API should return UP', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('UP');
    });

    test('Users API should return users', async () => {
        const response = await request(app).get('/api/users');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(2);
    });

});
