const { familyNotFound } = require('../errors');

/**
 * Vérifie que la famille existe, sinon lève une erreur famille introuvable.
 */
exports.ensureFamilyFound = (family) => {
    if (!family) {
        throw familyNotFound();
    }
    return family;
};
