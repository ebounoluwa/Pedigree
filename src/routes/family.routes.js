const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.post(
    '/auth/create',
    middlewares.validate(validators.createFamilySchema),
    controllers.createFamily
);
router.get('/utils/familyList', middlewares.authMiddleware, controllers.listFamilies);

module.exports = router;
