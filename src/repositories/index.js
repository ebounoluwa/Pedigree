/**
 * Réexporte tous les repositories de l'application.
 */

const userRepository = require('./user.repository');
const familyRepository = require('./family.repository');
const memberRepository = require('./member.repository');
const linkRepository = require('./link.repository');
const treeRepository = require('./tree.repository');

module.exports = {
    ...userRepository,
    ...familyRepository,
    ...memberRepository,
    ...linkRepository,
    ...treeRepository,
};
