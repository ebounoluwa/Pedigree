const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.get(
    '/profile',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.getProfile)
);
router.get(
    '/infos',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.getAdminInfo)
);
router.get(
    '/All-accounts',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.listUsers)
);
router.put(
    '/modifier/:email',
    middlewares.authMiddleware,
    middlewares.validate(validators.updateUserParamsSchema, 'params'),
    middlewares.validate(validators.updateUserSchema),
    middlewares.asyncHandler(controllers.updateUserByEmail)
);

module.exports = router;
