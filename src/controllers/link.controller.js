const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie la liste des types de lien disponibles.
 */
exports.listLinkTypes = (req, res) => {
    const linkTypes = services.listLinkTypes();

    res.status(constants.HTTP_STATUS.OK).json(linkTypes);
};
