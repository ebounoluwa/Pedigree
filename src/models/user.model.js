const mongoose = require('mongoose');
const { ROLES, SEXES } = require('../constants');

const userSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: Object.values(ROLES), required: false },
    sexe: { type: String, enum: SEXES, required: false },
    date_de_naissance: { type: Date, required: true },
    mot_de_passe: { type: String, required: true },
    id_famille: { type: String, required: false },
    id_membre: { type: String, required: false },
});

module.exports = mongoose.model('User', userSchema);
