const { AppError } = require('../errors');
const { HTTP_STATUS, MESSAGES } = require('../constants');

/**
 * Valide une partie de la requête avec le schéma Joi fourni.
 */
exports.validate = (schema, source = 'body') => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[source], {
            abortEarly: false,
        });

        if (error) {
            const message = error.details.map((detail) => detail.message).join(', ');
            const validationError = new AppError(
                message,
                HTTP_STATUS.BAD_REQUEST,
                'VALIDATION_ERROR'
            );

            return next(validationError);
        }

        req[source] = value;

        return next();
    };
};
