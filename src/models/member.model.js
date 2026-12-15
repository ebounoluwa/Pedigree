const mongoose = require('mongoose');
const { SEXES, MARITAL_STATUSES } = require('../constants');

const memberSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    sexe: { type: String, enum: SEXES, required: true },
    date_de_naissance: { type: Date, required: true },
    statut_matrimonial: {
        type: String,
        enum: MARITAL_STATUSES,
        required: false,
    },
    id_conjoint: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Membre',
        default: null,
    },
    id_pere: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Membre',
        default: null,
    },
    id_mere: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Membre',
        default: null,
    },
    profession: { type: String, required: false },
    religion: { type: String, required: false },
    religion_name: { type: String, required: false },
    groupe_sanguin: { type: String, required: true },
    signe_du_fa: { type: String, required: false },
    electrophorese: { type: String, required: true },
    id_user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    id_arbre: { type: mongoose.Schema.Types.ObjectId, ref: 'Arbre' },
    id_famille: { type: String, required: false },
});

module.exports = mongoose.model('Membre', memberSchema);
