const router = require('express').Router();
const ctrl = require('../controllers/categories.controller');
const auth = require('../middlewares/auth');
const isAdmin = require('../middlewares/roleCheck')('admin');

// El Coach puede verlas (GET)
router.get('/', auth, ctrl.getAll);

// SOLO el Admin puede crearlas (POST)
// Nota cómo ponemos auth PRIMERO y luego isAdmin
router.post('/', [auth, isAdmin], ctrl.create);

module.exports = router;