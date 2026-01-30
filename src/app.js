const express = require('express');
require('dotenv').config();

const userRoutes = require('./routes/user.routes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'User Management API is running' });
});

// User Routes
app.use('/api/users', userRoutes);

module.exports = app;
