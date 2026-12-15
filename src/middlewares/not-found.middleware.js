const { AppError } = require('../errors');
const { HTTP_STATUS, MESSAGES } = require('../constants');

/**
 * Renvoie une erreur 404 pour toute route non reconnue.
 */
exports.notFound = (req, res, next) => {
    const message = `${MESSAGES.COMMON.NOT_FOUND} : ${req.originalUrl}`;
    const error = new AppError(message, HTTP_STATUS.NOT_FOUND, 'NOT_FOUND');

    return next(error);
};
