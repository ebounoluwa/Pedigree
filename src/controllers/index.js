/**
 * Réexporte tous les contrôleurs de l'application.
 */

const authController = require('./auth.controller');
const userController = require('./user.controller');

module.exports = {
    ...authController,
    ...userController,
};
