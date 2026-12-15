/**
 * Réexporte tous les services de l'application.
 */

const authService = require('./auth.service');
const userService = require('./user.service');
const memberService = require('./member.service');
const familyService = require('./family.service');
const linkService = require('./link.service');

module.exports = {
    ...authService,
    ...userService,
    ...memberService,
    ...familyService,
    ...linkService,
};
