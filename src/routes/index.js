const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/utils', require('./user.routes'));

module.exports = router;
