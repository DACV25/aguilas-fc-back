const router = require('express').Router();
const authCtrl = require('../controllers/auth.controller');

// Esta será la URL: http://localhost:3000/api/auth/login
router.post('/login', authCtrl.login);

module.exports = router;