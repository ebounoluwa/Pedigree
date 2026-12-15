const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie le profil public de l'utilisateur connecté.
 */
exports.getProfile = async (req, res) => {
    const user = await services.getUserProfile(req.user.identity._id);

    res.status(constants.HTTP_STATUS.OK).json({ user });
};

/**
 * Renvoie les informations du propriétaire de la famille de l'utilisateur connecté.
 */
exports.getAdminInfo = async (req, res) => {
    const creator = await services.getAdminInfo(req.user.identity._id);

    res.status(constants.HTTP_STATUS.OK).json(creator);
};

/**
 * Liste tous les utilisateurs sans exposer leur mot de passe.
 */
exports.listUsers = async (req, res) => {
    const users = await services.listUsers();

    res.status(constants.HTTP_STATUS.OK).json(users);
};

/**
 * Met à jour un utilisateur identifié par l'email fourni en paramètre.
 */
exports.updateUserByEmail = async (req, res) => {
    const result = await services.updateUserByEmail(req.params.email, req.body);

    res.status(constants.HTTP_STATUS.OK).json(result);
};
