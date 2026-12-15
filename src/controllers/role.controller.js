const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie les rôles et permissions disponibles.
 */
exports.listRolePermissions = (req, res) => {
    const permissions = services.listRolePermissions();

    res.status(constants.HTTP_STATUS.OK).json(permissions);
};
