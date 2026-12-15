const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.get('/profile', middlewares.authMiddleware, controllers.getProfile);
router.get('/infos', middlewares.authMiddleware, controllers.getAdminInfo);
router.get('/All-accounts', middlewares.authMiddleware, controllers.listUsers);
router.put(
    '/modifier/:email',
    middlewares.authMiddleware,
    middlewares.validate(validators.updateUserParamsSchema, 'params'),
    middlewares.validate(validators.updateUserSchema),
    controllers.updateUserByEmail
);

module.exports = router;
