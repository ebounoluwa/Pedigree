/**
 * Réexporte toutes les vues de l'application.
 */

const userView = require('./user.view');
const familyView = require('./family.view');

module.exports = {
    ...userView,
    ...familyView,
};
