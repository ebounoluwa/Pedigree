const { AppError } = require('./app.error');
const { HTTP_STATUS, MESSAGES } = require('../constants');

/**
 * Fabrique l'erreur « email invalide ».
 */
exports.invalidEmail = () => {
    return new AppError(
        MESSAGES.AUTH.EMAIL_INVALID,
        HTTP_STATUS.UNAUTHORIZED,
        'AUTH_INVALID_EMAIL'
    );
};

/**
 * Fabrique l'erreur « mot de passe incorrect ».
 */
exports.invalidPassword = () => {
    return new AppError(
        MESSAGES.AUTH.PASSWORD_INVALID,
        HTTP_STATUS.UNAUTHORIZED,
        'AUTH_INVALID_PASSWORD'
    );
};

/**
 * Fabrique l'erreur « email déjà utilisé ».
 */
exports.emailAlreadyExists = () => {
    return new AppError(MESSAGES.AUTH.EMAIL_EXISTS, HTTP_STATUS.CONFLICT, 'AUTH_EMAIL_EXISTS');
};

/**
 * Fabrique l'erreur « accès interdit ».
 */
exports.forbidden = () => {
    return new AppError(MESSAGES.AUTH.FORBIDDEN, HTTP_STATUS.FORBIDDEN, 'AUTH_FORBIDDEN');
};
