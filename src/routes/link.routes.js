const router = require('express').Router();
const controllers = require('../controllers');
const middlewares = require('../middlewares');

router.get('/utils/typesDeLien', middlewares.authMiddleware, controllers.listLinkTypes);

module.exports = router;
