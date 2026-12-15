const { memberInfoNotFound } = require('../errors');

/**
 * Vérifie que les informations d'un membre existent, sinon lève une erreur dédiée.
 */
exports.ensureMemberInfoFound = (member) => {
    if (!member) {
        throw memberInfoNotFound();
    }
    return member;
};
