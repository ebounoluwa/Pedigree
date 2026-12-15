const services = require('../services');
const constants = require('../constants');

/**
 * Renvoie les données de l'arbre généalogique de l'utilisateur courant.
 */
exports.getFamilyTree = async (req, res) => {
    const tree = await services.getFamilyTree(req.user.identity._id);

    res.status(constants.HTTP_STATUS.OK).json(tree);
};
