/**
 * Réexporte tous les modèles de l'application.
 */

const User = require('./user.model');
const Family = require('./family.model');
const Member = require('./member.model');
const Link = require('./link.model');

module.exports = {
    User,
    Family,
    Member,
    Link,
};
