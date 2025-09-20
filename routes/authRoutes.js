const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');

router.get('/register', ctrl.showRegister);
router.post('/register', ctrl.register);

router.get('/login', ctrl.showLogin);
router.post('/login', ctrl.login);

router.post('/logout', ctrl.logout);

router.get('/forgot', ctrl.showForgot);
router.post('/forgot', ctrl.forgot);

module.exports = router;
