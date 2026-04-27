const { validationResult } = require('express-validator');
const userService = require('../services/user.service');

async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { username, password } = req.body;
    const user = await userService.findByUsername(username);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const valid = await userService.validatePassword(user, password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = userService.generateToken(user);
    const isProd = process.env.NODE_ENV === 'production';
    const cookieOptions = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'None' : 'Lax',
      maxAge: 1000 * 60 * 60, // 1 hour
      path: '/',
    };

    // Set JWT as HttpOnly cookie (production-ready)
    res.cookie('token', token, cookieOptions);
    // Do not return token in body for cookie-based auth
    res.json({ user: { id: user.id, username: user.username } });
  } catch (err) {
    next(err);
  }
}

async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { username, password } = req.body;
    const exists = await userService.findByUsername(username);
    if (exists) return res.status(409).json({ message: 'Username already exists' });

    const user = await userService.createUser({ username, password });

    // Auto-login: generate token and set cookie
    const token = userService.generateToken(user);
    const isProd = process.env.NODE_ENV === 'production';
    const cookieOptions = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'None' : 'Lax',
      maxAge: 1000 * 60 * 60, // 1 hour
      path: '/',
    };
    res.cookie('token', token, cookieOptions);
    res.status(201).json({ user: { id: user.id, username: user.username } });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') return res.status(409).json({ message: 'Username already exists' });
    next(err);
  }
}



async function changePassword(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const { currentPassword, newPassword } = req.body;
    const user = await userService.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const valid = await userService.validatePassword(user, currentPassword);
    if (!valid) return res.status(401).json({ message: 'Current password is incorrect' });

    await userService.updatePassword(userId, newPassword);
    res.json({ message: 'Password changed' });
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const user = await userService.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user.id, username: user.username });
  } catch (err) {
    next(err);
  }
}

async function getUser(req, res, next) {
  try {
    const id = req.params.id;
    const user = await userService.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user.id, username: user.username });
  } catch (err) {
    next(err);
  }
}

async function logout(req, res) {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie('token', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'None' : 'Lax',
    path: '/',
  });
  res.json({ message: 'Logged out' });
}

module.exports = { login, register, changePassword, getProfile, getUser, logout };
