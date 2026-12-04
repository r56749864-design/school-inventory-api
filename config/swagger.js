
const swaggerJsdoc = require('swagger-jsdoc');

const isProduction = process.env.NODE_ENV === 'production';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'School Inventory API',
      version: '1.0.0',
      description: 'API documentation for School Inventory Management System'
    },
    servers: [
      {
        url: isProduction
          ? 'https://school-inventory-api.vercel.app'
          : 'http://localhost:5000',
        description: isProduction
          ? 'Production server'
          : 'Local development server'
      }
    ],
    tags: [
      { name: 'Authentication', description: 'User registration and login' },
      { name: 'Categories', description: 'Category management' },
      { name: 'Items', description: 'Item management' },
      { name: 'Loans', description: 'Loan management' },
      { name: 'Returns', description: 'Return management' },
      { name: 'Activity Logs', description: 'Activity log management' },
      { name: 'External Activity', description: 'External activity callback' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        },
        apiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key'
        }
      },
      schemas: {
        Metadata: {
          type: 'object',
          properties: {
            created_by: { type: 'string', example: 'admin' },
            updated_by: { type: 'string', example: 'admin' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean', default: false }
          }
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string', example: 'Admin Sekolah' },
            email: { type: 'string', format: 'email' },
            role: {
              type: 'string',
              enum: ['admin', 'user']
            },
            ...{}
          }
        },
        Category: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string', example: 'Elektronik' },
            description: { type: 'string' },
            created_by: { type: 'string' },
            updated_by: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean' }
          },
          required: ['name']
        },
        Item: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string', example: 'Laptop' },
            description: { type: 'string' },
            stock: { type: 'integer', minimum: 0 },
            condition: {
              type: 'string',
              enum: ['good', 'minor_damage', 'major_damage']
            },
            imageUrl: { type: 'string' },
            category: { type: 'string', description: 'Category ObjectId' },
            created_by: { type: 'string' },
            updated_by: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean' }
          },
          required: ['name', 'stock', 'category']
        },
        Loan: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string', description: 'User ObjectId' },
            item: { type: 'string', description: 'Item ObjectId' },
            itemSnapshot: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                category: { type: 'string' }
              },
              required: ['name', 'category']
            },
            quantity: { type: 'integer', minimum: 1 },
            status: {
              type: 'string',
              enum: [
                'pending',
                'approved',
                'rejected',
                'borrowed',
                'returned',
                'overdue'
              ]
            },
            dueDate: { type: 'string', format: 'date-time' },
            created_by: { type: 'string' },
            updated_by: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean' }
          },
          required: ['user', 'item', 'quantity']
        },
        Return: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            loan: { type: 'string', description: 'Loan ObjectId' },
            returnDate: { type: 'string', format: 'date-time' },
            condition: {
              type: 'string',
              enum: ['good', 'minor_damage', 'major_damage']
            },
            status: {
              type: 'string',
              enum: ['pending', 'approved', 'rejected']
            },
            created_by: { type: 'string' },
            updated_by: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean' }
          },
          required: ['loan']
        },
        ActivityLog: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: {
              type: 'string',
              nullable: true,
              description: 'User ObjectId'
            },
            activityType: { type: 'string' },
            description: { type: 'string' },
            source: { type: 'string', default: 'internal' },
            created_by: { type: 'string' },
            updated_by: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            archived: { type: 'boolean' }
          },
          required: ['activityType', 'description']
        }
      }
    }
  },
  apis: ['./route/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
