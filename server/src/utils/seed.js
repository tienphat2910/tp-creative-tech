require('dotenv').config();
const { sequelize } = require('../config/db');
const userService = require('../services/user.service');
const logger = require('./logger');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const username = 'admin';
    const password = 'admin123';

    const existing = await userService.findByUsername(username);
    if (existing) {
      logger.info('User already exists:', username);
      process.exit(0);
    }

    const user = await userService.createUser({ username, password });
    logger.info('Created user:', user.username, 'id:', user.id);
    process.exit(0);
  } catch (err) {
    logger.error('Seeding failed', err);
    process.exit(1);
  }
}

seed();
