/**
 * Réexporte tous les validators de l'application.
 */

const authValidator = require('./auth.validator');
const userValidator = require('./user.validator');
const memberValidator = require('./member.validator');
const familyValidator = require('./family.validator');

module.exports = {
    ...authValidator,
    ...userValidator,
    ...memberValidator,
    ...familyValidator,
};
