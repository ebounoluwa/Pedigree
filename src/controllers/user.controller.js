const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie le profil public de l'utilisateur connecté.
 */
exports.getProfile = async (req, res, next) => {
    try {
        const user = await services.getUserProfile(req.user.identity._id);
        res.status(constants.HTTP_STATUS.OK).json({ user });
    } catch (err) {
        next(err);
    }
};

/**
 * Renvoie les informations du propriétaire de la famille de l'utilisateur connecté.
 */
exports.getAdminInfo = async (req, res, next) => {
    try {
        const creator = await services.getAdminInfo(req.user.identity._id);
        res.status(constants.HTTP_STATUS.OK).json(creator);
    } catch (err) {
        next(err);
    }
};

/**
 * Liste tous les utilisateurs sans exposer leur mot de passe.
 */
exports.listUsers = async (req, res, next) => {
    try {
        const users = await services.listUsers();
        res.status(constants.HTTP_STATUS.OK).json(users);
    } catch (err) {
        next(err);
    }
};

/**
 * Met à jour un utilisateur identifié par l'email fourni en paramètre.
 */
exports.updateUserByEmail = async (req, res, next) => {
    try {
        const result = await services.updateUserByEmail(req.params.email, req.body);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};
