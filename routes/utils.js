const express = require('express');
const router = express.Router();
const { send_permission_log } = require('../controllers/RoleController.js');

//route pour afficher les infos concernant les permissions des deux roles
router.get('/All-Permision', send_permission_log);

module.exports = router;
