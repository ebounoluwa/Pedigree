const mongoose = require('mongoose');
const { TYPES_LIENS } = require('../constants');

const linkSchema = new mongoose.Schema({
    type_de_lien: { type: String, enum: TYPES_LIENS, required: true },
    id_user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    id_membre: { type: mongoose.Schema.Types.ObjectId, ref: 'Membre', required: true },
});

module.exports = mongoose.model('Lien', linkSchema);
