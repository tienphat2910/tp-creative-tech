const app = require('./app');
const { sequelize } = require('./config/db');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;
async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => {
      logger.info(`Server listening on port ${PORT}`);
      logger.info(`API DOCS http://localhost:${PORT}/api-docs/`);
    });
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
}
start();
