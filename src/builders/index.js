/**
 * Réexporte tous les builders de l'application.
 */

const userBuilder = require('./user.builder');
const familyBuilder = require('./family.builder');
const memberBuilder = require('./member.builder');

module.exports = {
    ...userBuilder,
    ...familyBuilder,
    ...memberBuilder,
};
