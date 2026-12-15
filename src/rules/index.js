/**
 * Réexporte toutes les règles de l'application.
 */

const userExistsRule = require('./auth.userExists.rule');
const passwordMatchesRule = require('./auth.passwordMatches.rule');
const userFoundRule = require('./user.userFound.rule');
const familyFoundRule = require('./user.familyFound.rule');
const familyOwnerFoundRule = require('./user.familyOwnerFound.rule');
const memberFoundRule = require('./member.memberFound.rule');
const memberInfoFoundRule = require('./member.memberInfoFound.rule');
const memberNotExistsRule = require('./member.memberNotExists.rule');
const linkFoundRule = require('./member.linkFound.rule');

module.exports = {
    ...userExistsRule,
    ...passwordMatchesRule,
    ...userFoundRule,
    ...familyFoundRule,
    ...familyOwnerFoundRule,
    ...memberFoundRule,
    ...memberInfoFoundRule,
    ...memberNotExistsRule,
    ...linkFoundRule,
};
