const { memberAlreadyExists } = require('../errors');

/**
 * Vérifie qu'aucun membre correspondant n'existe déjà, sinon lève une erreur de doublon.
 */
exports.ensureMemberNotExists = (member) => {
    if (member) {
        throw memberAlreadyExists();
    }
    return true;
};
