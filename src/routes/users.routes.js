const router = require('express').Router();
const userCtrl = require('../controllers/users.controller');
const auth = require('../middlewares/auth');
const isAdmin = require('../middlewares/roleCheck')('admin');

// Solo el Admin puede crear nuevos usuarios
router.post('/', [auth, isAdmin], userCtrl.create);

module.exports = router;