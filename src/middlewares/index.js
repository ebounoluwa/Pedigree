/**
 * Réexporte tous les middlewares de l'application.
 */

const validateMiddleware = require('./validate.middleware');
const errorHandlerMiddleware = require('./error-handler.middleware');
const notFoundMiddleware = require('./not-found.middleware');
const authMiddleware = require('./auth.middleware');
const authorizeMiddleware = require('./authorize.middleware');
const asyncHandlerMiddleware = require('./async-handler.middleware');

module.exports = {
    ...validateMiddleware,
    ...errorHandlerMiddleware,
    ...notFoundMiddleware,
    ...authMiddleware,
    ...authorizeMiddleware,
    ...asyncHandlerMiddleware,
};
