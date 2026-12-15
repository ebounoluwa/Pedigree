/**
 * Réexporte tous les contrôleurs de l'application.
 */

const authController = require('./auth.controller');
const userController = require('./user.controller');
const memberController = require('./member.controller');
const familyController = require('./family.controller');
const linkController = require('./link.controller');
const treeController = require('./tree.controller');
const roleController = require('./role.controller');

module.exports = {
    ...authController,
    ...userController,
    ...memberController,
    ...familyController,
    ...linkController,
    ...treeController,
    ...roleController,
};
