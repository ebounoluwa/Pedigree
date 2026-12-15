const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/utils', require('./user.routes'));
router.use('/', require('./member.routes'));
router.use('/', require('./family.routes'));
router.use('/', require('./link.routes'));
router.use('/', require('./tree.routes'));
router.use('/', require('./role.routes'));

module.exports = router;
