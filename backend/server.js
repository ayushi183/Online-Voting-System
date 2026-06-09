/**
 * Online Voting System - Backend Server
 * Entry point that initializes database connections, configures middleware,
 * mounts API routes, and starts the HTTP listener.
 */

// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/error');

// Import Route Handlers
const authRoutes = require('./routes/authRoutes');
const electionRoutes = require('./routes/electionRoutes');
const voteRoutes = require('./routes/voteRoutes');

// Initialize Express App
const app = express();

// Establish Database Connection
connectDB();

// Global Middleware Configuration
app.use(cors({
  origin: '*', // Allow all origins for development; restrict in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware to process incoming JSON payloads
app.use(express.json());

// API Base Routes
app.get('/api/status', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Online Voting System API is fully operational',
    version: '1.0.0',
    env: process.env.NODE_ENV
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/elections', electionRoutes);
app.use('/api/votes', voteRoutes);

// Fallback for undefined routes
app.use('*', (req, res, next) => {
  res.status(404);
  next(new Error(`Requested resource not found: ${req.originalUrl}`));
});

// Register Global Error Handling Middleware (must be registered after routes)
app.use(errorHandler);

// Launch Express Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Backend server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
