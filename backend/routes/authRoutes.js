const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const authController = require('../controllers/authController');
const { checkAuth } = require('../middleware/auth');

router.post('/register', [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password must be at least 6 characters long').isLength({ min: 6 })
], authController.register);

router.post('/login', authController.login);

router.get('/me', checkAuth, authController.getMe);

module.exports = router;
