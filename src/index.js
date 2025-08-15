require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const webhookRoutes = require('./routes/webhook');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.json());

// Routes
app.use('/webhook', webhookRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.status(200).send({
    status: 'success',
    message: 'Meta Webhook Server is running'
  });
});

// Start server with port fallback mechanism
const startServer = (port) => {
  try {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    if (error.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying port ${port + 1}`);
      startServer(port + 1);
    } else {
      console.error('Server error:', error);
    }
  }
};

// Start the server with the initial port
startServer(PORT);
