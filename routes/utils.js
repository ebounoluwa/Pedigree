const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { send_permission_log } = require('../controllers/RoleController.js');
const { get_family_list } = require('../controllers/family_controller.js');
const { getMembreParSexe } = require('../controllers/membreController');
const { getTypesDeLien } = require('../controllers/lienController');

//route pour afficher les infos concernant les permissions des deux roles
router.get('/All-Permision', send_permission_log);

//Route pour aficher la list des familles enrégistrer
router.get('/familyList', get_family_list);

//Route pour récuperer les types de lien
router.get('/typesDeLien', getTypesDeLien);

//Route pour recupérer les membres par sexe pour un utilisateur
router.get('/recuperer/:sexe', authMiddleware, getMembreParSexe);

module.exports = router;
