const helpers = require('../helpers');
const repositories = require('../repositories');

/**
 * Récupère l'arbre généalogique de la famille de l'utilisateur courant.
 */
exports.getFamilyTree = async (userId) => {
    const user = await helpers.findUserOrThrow(userId);

    return repositories.aggregateFamilyTree(user.id_famille);
};
