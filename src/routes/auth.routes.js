const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');

router.post('/enregistrer', middlewares.validate(validators.registerSchema), controllers.register);
router.post('/connexion', middlewares.validate(validators.loginSchema), controllers.login);

module.exports = router;
