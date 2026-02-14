const jwt = require('jsonwebtoken');

const router = require('express').Router();
const ctrl = require('../controllers/students.controller');
const auth = require('../middlewares/auth');

router.get('/', auth, ctrl.getAll);
router.post('/', auth, ctrl.create);

module.exports = router;

