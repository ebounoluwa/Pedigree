const router = require('express').Router();
const controllers = require('../controllers');
const middlewares = require('../middlewares');

router.get('/utils/All-Permision', middlewares.authMiddleware, controllers.listRolePermissions);

module.exports = router;
