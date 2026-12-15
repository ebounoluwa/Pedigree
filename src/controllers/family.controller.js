const services = require('../services');
const constants = require('../constants');

/**
 * Crée une famille ou renvoie la famille existante.
 */
exports.createFamily = async (req, res, next) => {
    try {
        const result = await services.createFamily(req.body);
        const status = result.fam_exist ? constants.HTTP_STATUS.OK : constants.HTTP_STATUS.CREATED;
        res.status(status).json(result);
    } catch (err) {
        next(err);
    }
};

/**
 * Liste toutes les familles enregistrées.
 */
exports.listFamilies = async (req, res, next) => {
    try {
        const families = await services.listFamilies();
        res.status(constants.HTTP_STATUS.OK).json(families);
    } catch (err) {
        next(err);
    }
};
