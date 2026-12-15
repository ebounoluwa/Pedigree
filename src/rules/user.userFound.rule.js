const { userNotFound } = require('../errors');

/**
 * Vérifie que l'utilisateur existe, sinon lève une erreur utilisateur introuvable.
 */
exports.ensureUserFound = (user) => {
    if (!user) {
        throw userNotFound();
    }
    return user;
};
