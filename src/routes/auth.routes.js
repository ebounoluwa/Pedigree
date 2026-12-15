const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.post(
    '/enregistrer',
    middlewares.validate(validators.registerSchema),
    middlewares.asyncHandler(controllers.register)
);
router.post(
    '/connexion',
    middlewares.validate(validators.loginSchema),
    middlewares.asyncHandler(controllers.login)
);

module.exports = router;
