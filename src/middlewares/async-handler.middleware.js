/**
 * Encapsule un contrôleur asynchrone et transmet ses erreurs au middleware suivant.
 */
exports.asyncHandler = (handler) => {
    return (req, res, next) => {
        Promise.resolve(handler(req, res, next)).catch(next);
    };
};
