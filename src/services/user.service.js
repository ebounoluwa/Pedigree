const { MESSAGES } = require('../constants');
const helpers = require('../helpers');
const repositories = require('../repositories');
const rules = require('../rules');
const views = require('../views');

/**
 * Récupère le profil public de l'utilisateur connecté.
 */
exports.getUserProfile = async (userId) => {
    const user = await repositories.findUserById(userId, views.USER_PUBLIC_VIEW);
    rules.ensureUserFound(user);
    return user;
};

/**
 * Liste tous les utilisateurs sans exposer leur mot de passe.
 */
exports.listUsers = () => repositories.findUsers(views.USER_PUBLIC_VIEW);

/**
 * Met à jour un utilisateur identifié par son email.
 */
exports.updateUserByEmail = async (email, data) => {
    const payload = await helpers.prepareUserUpdate(data);
    const updatedUser = await repositories.updateUserByEmail(
        email,
        payload,
        views.USER_PUBLIC_VIEW
    );
    rules.ensureUserFound(updatedUser);
    return { message: MESSAGES.USER.UPDATED };
};

/**
 * Renvoie les informations du propriétaire de la famille de l'utilisateur connecté.
 */
exports.getAdminInfo = (userId) => helpers.resolveAdminCreator(userId);
