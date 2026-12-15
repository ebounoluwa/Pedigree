const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/utils', require('./user.routes'));
router.use('/', require('./member.routes'));
router.use('/', require('./family.routes'));
router.use('/', require('./link.routes'));

module.exports = router;
