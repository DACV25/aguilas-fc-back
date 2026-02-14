const router = require('express').Router();
const ctrl = require('../controllers/payments.controller');
const auth = require('../middlewares/auth');

router.post('/',auth,ctrl.create);
router.get('/stats', auth, ctrl.getStats);

module.exports = router;