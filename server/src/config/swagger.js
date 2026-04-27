const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'API', version: '1.0.0', description: 'Server API' },
  },
  apis: ['./src/routes/*.js', './src/models/*.js', './src/controllers/*.js'],
};

module.exports = swaggerJsdoc(options);
