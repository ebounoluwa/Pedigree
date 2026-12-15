const constants = require('../constants');

/**
 * Retourne le catalogue des rôles et de leurs permissions.
 */
exports.listRolePermissions = () => {
    return constants.ROLE_PERMISSIONS;
};
