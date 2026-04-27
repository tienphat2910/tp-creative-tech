const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const specs = require('./config/swagger');
const userRoutes = require('./routes/user.route');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();
const corsOptions = {
	origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
	credentials: true,
};
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

app.use('/api', userRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use(errorHandler);

module.exports = app;
