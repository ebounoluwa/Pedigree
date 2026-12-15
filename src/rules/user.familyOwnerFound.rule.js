const { familyOwnerNotFound } = require('../errors');

/**
 * Vérifie que le propriétaire de famille existe, sinon lève une erreur dédiée.
 */
exports.ensureFamilyOwnerFound = (owner) => {
    if (!owner) {
        throw familyOwnerNotFound();
    }
    return owner;
};
