/**
 * Réexporte la configuration de l'application.
 */

const envConfig = require('./env');
const db = require('./db');

module.exports = {
    ...envConfig,
    ...db,
};
