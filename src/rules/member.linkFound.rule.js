const { memberLinkNotFound } = require('../errors');

/**
 * Vérifie qu'un lien de membre existe, sinon lève une erreur lien introuvable.
 */
exports.ensureLinkFound = (link) => {
    if (!link) {
        throw memberLinkNotFound();
    }
    return link;
};
