const express = require('express');
const router = express.Router();
const { send_permission_log } = require('../controllers/RoleController.js');
const { getTypesDeLien } = require('../controllers/lienController');

//route pour afficher les infos concernant les permissions des deux roles
router.get('/All-Permision', send_permission_log);

//Route pour récuperer les types de lien
router.get('/typesDeLien', getTypesDeLien);

module.exports = router;
