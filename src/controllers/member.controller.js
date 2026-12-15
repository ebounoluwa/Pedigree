const services = require('../services');
const constants = require('../constants');

/**
 * Ajoute un membre à la famille avec un lien.
 */
exports.addMember = async (req, res, next) => {
    try {
        const result = await services.addMember(req.user.identity._id, req.body);
        res.status(constants.HTTP_STATUS.CREATED).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Ajoute l'utilisateur courant comme membre de sa famille.
 */
exports.addUserAsMember = async (req, res, next) => {
    try {
        const result = await services.addUserAsMember(req.user.identity._id, req.body);
        res.status(constants.HTTP_STATUS.CREATED).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Ajoute l'administrateur courant comme membre de sa famille.
 */
exports.addAdminAsMember = async (req, res, next) => {
    try {
        const result = await services.addAdminAsMember(req.user.identity._id, req.body);
        res.status(constants.HTTP_STATUS.CREATED).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Liste les membres de la famille de l'utilisateur courant.
 */
exports.listFamilyMembers = async (req, res, next) => {
    try {
        const members = await services.listFamilyMembers(req.user.identity._id);
        res.status(constants.HTTP_STATUS.OK).json(members);
    } catch (err) {
        next(err);
    }
};

/**
 * Liste les membres de la famille de l'utilisateur courant pour un sexe donné.
 */
exports.getMembersBySex = async (req, res, next) => {
    try {
        const members = await services.getMembersBySex(req.user.identity._id, req.params.sexe);
        res.status(constants.HTTP_STATUS.OK).json(members);
    } catch (err) {
        next(err);
    }
};

/**
 * Renvoie les informations du membre rattaché à l'utilisateur courant.
 */
exports.getUserMemberInfo = async (req, res, next) => {
    try {
        const result = await services.getUserMemberInfo(req.user.identity._id);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Renvoie les détails d'un membre par son identifiant.
 */
exports.getMemberDetails = async (req, res, next) => {
    try {
        const result = await services.getMemberDetails(req.user.identity._id, req.params.id);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Met à jour un membre par son identifiant.
 */
exports.updateMember = async (req, res, next) => {
    try {
        const result = await services.updateMember(req.params.id, req.body);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Met à jour le profil membre de l'utilisateur courant.
 */
exports.updateUserMemberProfile = async (req, res, next) => {
    try {
        const result = await services.updateUserMemberProfile(req.user.identity._id, req.body);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Met à jour le profil membre de l'administrateur courant.
 */
exports.updateAdminMemberProfile = async (req, res, next) => {
    try {
        const result = await services.updateAdminMemberProfile(req.user.identity._id, req.body);
        res.status(constants.HTTP_STATUS.OK).json(result);
    } catch (err) {
        next(err);
    }
};
