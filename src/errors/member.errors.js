const { AppError } = require('./app.error');
const { HTTP_STATUS, MESSAGES } = require('../constants');

/**
 * Fabrique l'erreur « membre déjà présent dans la famille ».
 */
exports.memberAlreadyExists = () => {
    return new AppError(
        MESSAGES.MEMBER.ALREADY_EXISTS,
        HTTP_STATUS.CONFLICT,
        'MEMBER_ALREADY_EXISTS'
    );
};

/**
 * Fabrique l'erreur « membre introuvable ».
 */
exports.memberNotFound = () => {
    return new AppError(MESSAGES.MEMBER.NOT_FOUND, HTTP_STATUS.NOT_FOUND, 'MEMBER_NOT_FOUND');
};

/**
 * Fabrique l'erreur « informations du membre introuvables ».
 */
exports.memberInfoNotFound = () => {
    return new AppError(
        MESSAGES.MEMBER.INFO_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        'MEMBER_INFO_NOT_FOUND'
    );
};

/**
 * Fabrique l'erreur « lien du membre introuvable ».
 */
exports.memberLinkNotFound = () => {
    return new AppError(
        MESSAGES.MEMBER.LINK_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        'MEMBER_LINK_NOT_FOUND'
    );
};
