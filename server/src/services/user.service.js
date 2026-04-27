const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

async function findByUsername(username) {
  return User.findOne({ where: { username } });
}

async function createUser({ username, password }) {
  const hash = await bcrypt.hash(password, 10);
  return User.create({ username, password: hash });
}

async function validatePassword(user, password) {
  return bcrypt.compare(password, user.password);
}

function generateToken(user) {
  const payload = { id: user.id, username: user.username };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
}

async function findById(id) {
  return User.findByPk(id);
}

async function updatePassword(userId, newPassword) {
  const hash = await bcrypt.hash(newPassword, 10);
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found');
  await user.update({ password: hash });
  return user;
}

module.exports = { findByUsername, createUser, validatePassword, generateToken, findById, updatePassword };
