/**
 * Réexporte tous les services de l'application.
 */

const authService = require('./auth.service');
const userService = require('./user.service');

module.exports = {
    ...authService,
    ...userService,
};
