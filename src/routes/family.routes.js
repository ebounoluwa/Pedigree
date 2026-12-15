const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.post(
    '/auth/create',
    middlewares.validate(validators.createFamilySchema),
    middlewares.asyncHandler(controllers.createFamily)
);
router.get(
    '/utils/familyList',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.listFamilies)
);

module.exports = router;
