/**
 * Réexporte toutes les constantes de l'application.
 */

const httpStatus = require('./http-status');
const roles = require('./roles');
const messages = require('./messages');
const sexe = require('./sexe');
const linkTypes = require('./link-types');
const maritalStatuses = require('./marital-statuses');
const religions = require('./religions');

module.exports = {
    ...httpStatus,
    ...roles,
    ...messages,
    ...sexe,
    ...linkTypes,
    ...maritalStatuses,
    ...religions,
};
