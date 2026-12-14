const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const connectDB = require('./config/database');

// Register Models
require('./model/category');
require('./model/item');
require('./model/loan');
require('./model/return');
require('./model/user');
require('./model/activityLog');

// Routes
const authRoute = require('./route/authRoute');
const itemRoute = require('./route/itemRoute');
const categoryRoute = require('./route/categoryRoute');
const returnRoute = require('./route/returnRoute');
const externalActivityRoute = require('./route/externalActivityRoute');
const activityLogRoute = require('./route/activityLogRoute');
const loanRoute = require('./route/loanRoute');

// Middleware
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(logger);

// Database connection
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to School Inventory API',
    version: '1.0.0',
    documentation: '/api-docs/'
  });
});

// Swagger JSON Specification
app.get('/api-docs.json', (req, res) => {
  res.status(200).json(swaggerSpec);
});

// Swagger Documentation using CDN
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCssUrl:
      'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css',
    customJs: [
      'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js',
      'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-standalone-preset.js'
    ]
  })
);

app.use('/api/auth', authRoute);
app.use('/api/items', itemRoute);
app.use('/api/categories', categoryRoute);
app.use('/api/returns', returnRoute);
app.use('/api/external', externalActivityRoute);
app.use('/api/activity-logs', activityLogRoute);
app.use('/api/loans', loanRoute);

app.use(notFound);
app.use(errorHandler);

module.exports = app;