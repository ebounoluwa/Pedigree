const express = require('express');
const router = express.Router();
const {yupValidator} = require('../middleware/yup');
const {connexionDto} = require('../dto/connexionDto');
const { enregistrerUtilisateur, connecterUtilisateur } = require('../controllers/userController');
const { addUserDto } = require('../dto/adduserDto.js');

// Route pour enregistrer un utilisateur
router.post('/enregistrer', yupValidator(addUserDto), enregistrerUtilisateur);

// Route pour connecter un utilisateur 
router.post('/connexion', yupValidator(connexionDto), connecterUtilisateur);

module.exports = router;
