const repositories = require('../repositories');
const rules = require('../rules');
const utils = require('../utils');
const views = require('../views');

/**
 * Récupère un utilisateur par identifiant ou lève une erreur s'il n'existe pas.
 */
const findUserOrThrow = async (userId) => {
    const user = await repositories.findUserById(userId, views.USER_PUBLIC_VIEW);

    rules.ensureUserFound(user);

    return user;
};

exports.findUserOrThrow = findUserOrThrow;

/**
 * Prépare les données de modification d'un utilisateur, mot de passe haché si fourni.
 */
exports.prepareUserUpdate = async (data) => {
    const payload = { ...data };

    if (payload.mot_de_passe) {
        payload.mot_de_passe = await utils.hash(payload.mot_de_passe);
    }

    return payload;
};

/**
 * Résout le propriétaire de la famille de l'utilisateur connecté.
 */
exports.resolveAdminCreator = async (userId) => {
    const user = await findUserOrThrow(userId);

    const family = await repositories.findFamilyByNameAndId(
        user.nom,
        user.id_famille,
        views.FAMILY_OWNER_VIEW
    );

    rules.ensureFamilyFound(family);

    const creator = await repositories.findUserById(family.id_creator, views.USER_PUBLIC_VIEW);

    rules.ensureFamilyOwnerFound(creator);

    return creator;
};
