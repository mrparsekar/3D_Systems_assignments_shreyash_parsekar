const express = require('express');
const cors = require('cors');
require('dotenv').config();
const tasksRouter = require('./routes/tasks');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Test database connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err.message);
  });

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Vite default port and alternative
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/tasks', tasksRouter);

// Root route (optional)
app.get('/', (req, res) => {
  res.send('Task Manager Backend Running');
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
