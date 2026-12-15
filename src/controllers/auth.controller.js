const services = require('../services');
const constants = require('../constants');

/**
 * Inscrit un utilisateur à partir du corps de la requête.
 */
exports.register = async (req, res) => {
    const result = await services.registerUser(req.body);

    res.status(constants.HTTP_STATUS.CREATED).json(result);
};

/**
 * Connecte un utilisateur à partir du corps de la requête.
 */
exports.login = async (req, res) => {
    const result = await services.loginUser(req.body);

    res.status(constants.HTTP_STATUS.OK).json(result);
};
