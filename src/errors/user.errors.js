const { AppError } = require('./app.error');
const { HTTP_STATUS, MESSAGES } = require('../constants');

/**
 * Fabrique l'erreur « utilisateur introuvable ».
 */
exports.userNotFound = () =>
    new AppError(MESSAGES.USER.NOT_FOUND, HTTP_STATUS.NOT_FOUND, 'USER_NOT_FOUND');

/**
 * Fabrique l'erreur « famille introuvable ».
 */
exports.familyNotFound = () =>
    new AppError(MESSAGES.USER.FAMILY_NOT_FOUND, HTTP_STATUS.NOT_FOUND, 'USER_FAMILY_NOT_FOUND');

/**
 * Fabrique l'erreur « propriétaire de famille introuvable ».
 */
exports.familyOwnerNotFound = () =>
    new AppError(
        MESSAGES.USER.FAMILY_OWNER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        'USER_FAMILY_OWNER_NOT_FOUND'
    );
