/**
 * Réexporte tous les services de l'application.
 */

const authService = require('./auth.service');
const userService = require('./user.service');
const memberService = require('./member.service');

module.exports = {
    ...authService,
    ...userService,
    ...memberService,
};
