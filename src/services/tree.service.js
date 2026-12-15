const repositories = require('../repositories');
const rules = require('../rules');
const views = require('../views');

/**
 * Récupère l'arbre généalogique de la famille de l'utilisateur courant.
 */
exports.getFamilyTree = async (userId) => {
    const user = await repositories.findUserById(userId, views.USER_PUBLIC_VIEW);
    rules.ensureUserFound(user);
    return repositories.aggregateFamilyTree(user.id_famille);
};
