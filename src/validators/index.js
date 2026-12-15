/**
 * Réexporte tous les validators de l'application.
 */

const authValidator = require('./auth.validator');
const userValidator = require('./user.validator');
const memberValidator = require('./member.validator');

module.exports = {
    ...authValidator,
    ...userValidator,
    ...memberValidator,
};
