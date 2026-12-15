const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie les rôles et permissions disponibles.
 */
exports.listRolePermissions = (req, res, next) => {
    try {
        res.status(constants.HTTP_STATUS.OK).json(services.listRolePermissions());
    } catch (err) {
        next(err);
    }
};
