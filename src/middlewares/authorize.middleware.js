const errors = require('../errors');

/**
 * Autorise l'accès à la route uniquement pour les rôles fournis.
 */
exports.authorize = (...roles) => {
    return (req, res, next) => {
        const role = req.user && req.user.identity && req.user.identity.role;

        if (!roles.includes(role)) {
            return next(errors.forbidden());
        }

        return next();
    };
};
