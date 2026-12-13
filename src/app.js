const express = require('express');

const app = express();

app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to my Node.js Jenkins project'
    });
});

// Health API
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'Application is running successfully'
    });
});

// Users API
app.get('/api/users', (req, res) => {
    res.status(200).json([
        { id: 1, name: 'John' },
        { id: 2, name: 'David' }
    ]);
});

module.exports = app;
