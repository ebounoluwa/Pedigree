const router = require('express').Router();
const controllers = require('../controllers');
const middlewares = require('../middlewares');

router.get('/tree/generation', middlewares.authMiddleware, controllers.getFamilyTree);

module.exports = router;
