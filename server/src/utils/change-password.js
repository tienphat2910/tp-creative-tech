require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/db');
const User = require('../models/user.model');
const logger = require('./logger');

async function changePassword(identifier, newPassword) {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const where = Number.isInteger(Number(identifier)) ? { id: Number(identifier) } : { username: identifier };
    const user = await User.findOne({ where });
    if (!user) {
      logger.error('User not found:', identifier);
      process.exit(2);
    }

    const hash = await bcrypt.hash(newPassword, 10);
    await user.update({ password: hash });
    logger.info('Password updated for user:', user.username);
    process.exit(0);
  } catch (err) {
    logger.error('Failed to change password', err);
    process.exit(1);
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.log('Usage: node src/utils/change-password.js <username|id> <newPassword>');
    process.exit(1);
  }
  changePassword(args[0], args[1]);
}
