const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie la liste des types de lien disponibles.
 */
exports.listLinkTypes = (req, res, next) => {
    try {
        res.status(constants.HTTP_STATUS.OK).json(services.listLinkTypes());
    } catch (err) {
        next(err);
    }
};
