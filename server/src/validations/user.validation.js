const { body } = require('express-validator');

const loginValidation = [
  body('username').isString().notEmpty().withMessage('username is required'),
  body('password').isString().notEmpty().withMessage('password is required'),
];

const registerValidation = [
  body('username').isString().notEmpty().withMessage('username is required'),
  body('password')
    .isString()
    .isLength({ min: 6 })
    .withMessage('password must be at least 6 characters'),
];

module.exports = { loginValidation, registerValidation };

const changePasswordValidation = [
  body('currentPassword').isString().notEmpty().withMessage('currentPassword is required'),
  body('newPassword')
    .isString()
    .isLength({ min: 6 })
    .withMessage('newPassword must be at least 6 characters'),
];

module.exports = { loginValidation, registerValidation, changePasswordValidation };
