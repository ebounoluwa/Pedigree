const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const { validate, authMiddleware } = require('../middlewares');

router.get('/profile', authMiddleware, controllers.getProfile);
router.get('/infos', authMiddleware, controllers.getAdminInfo);
router.get('/All-accounts', authMiddleware, controllers.listUsers);
router.put(
    '/modifier/:email',
    authMiddleware,
    validate(validators.updateUserParamsSchema, 'params'),
    validate(validators.updateUserSchema),
    controllers.updateUserByEmail
);

module.exports = router;
