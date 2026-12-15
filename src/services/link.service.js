const constants = require('../constants');

/**
 * Retourne la liste des types de lien disponibles.
 */
exports.listLinkTypes = () => {
    return constants.TYPES_LIENS;
};
