const { memberNotFound } = require('../errors');

/**
 * Vérifie qu'un membre existe, sinon lève une erreur membre introuvable.
 */
exports.ensureMemberFound = (member) => {
    if (!member) {
        throw memberNotFound();
    }
    return member;
};
