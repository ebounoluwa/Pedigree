/**
 * Réexporte tous les contrôleurs de l'application.
 */

const authController = require('./auth.controller');
const userController = require('./user.controller');
const memberController = require('./member.controller');

module.exports = {
    ...authController,
    ...userController,
    ...memberController,
};
