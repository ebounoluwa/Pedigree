const { AppError } = require('../errors');
const { HTTP_STATUS, MESSAGES } = require('../constants');
const utils = require('../utils');

/**
 * Vérifie le jeton JWT et attache l'identité décodée à la requête.
 */
exports.authMiddleware = (req, res, next) => {
    const header = req.header('Authorization');

    if (!header || !header.startsWith('Bearer ')) {
        const error = new AppError(
            MESSAGES.AUTH.UNAUTHORIZED,
            HTTP_STATUS.UNAUTHORIZED,
            'AUTH_UNAUTHORIZED'
        );

        return next(error);
    }

    const token = header.split(' ')[1];
    req.user = utils.verifyToken(token);

    return next();
};
