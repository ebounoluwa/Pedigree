/**
 * Réexporte toutes les erreurs de l'application.
 */

const appError = require('./app.error');
const authErrors = require('./auth.errors');
const userErrors = require('./user.errors');
const memberErrors = require('./member.errors');

module.exports = {
    ...appError,
    ...authErrors,
    ...userErrors,
    ...memberErrors,
};
