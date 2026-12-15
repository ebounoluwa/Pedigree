const constants = require('../constants');
const helpers = require('../helpers');
const repositories = require('../repositories');
const rules = require('../rules');
const views = require('../views');

/**
 * Ajoute un membre à la famille de l'utilisateur courant avec son lien.
 */
exports.addMember = async (userId, data) => {
    const user = await helpers.findUserOrThrow(userId);

    const plan = helpers.prepareMemberCreation(data, user);
    const member = await helpers.createUniqueMember(plan);

    await helpers.createMemberLink(member._id, userId, plan.type_de_lien);

    return { message: constants.MESSAGES.MEMBER.CREATED };
};

/**
 * Ajoute l'utilisateur courant comme membre de sa famille avec son lien.
 */
exports.addUserAsMember = async (userId, data) => {
    const user = await helpers.findUserOrThrow(userId);

    const plan = helpers.prepareMemberCreation(data, user);
    const member = await helpers.createUniqueMember(plan);

    await helpers.attachMemberToUser(userId, member._id);
    await helpers.createMemberLink(member._id, userId, plan.type_de_lien);

    return { message: constants.MESSAGES.MEMBER.ADDED };
};

/**
 * Ajoute l'administrateur courant comme membre de sa famille.
 */
exports.addAdminAsMember = async (userId, data) => {
    const user = await helpers.findUserOrThrow(userId);

    const plan = helpers.prepareAdminSelfMember(data, user);
    const member = await helpers.createUniqueMember(plan);

    await helpers.attachMemberToUser(userId, member._id);

    return { message: constants.MESSAGES.MEMBER.ADDED };
};

/**
 * Liste les membres de la famille de l'utilisateur courant.
 */
exports.listFamilyMembers = async (userId) => {
    const user = await helpers.findUserOrThrow(userId);

    return repositories.findMembersByFamilyId(user.id_famille, views.MEMBER_PUBLIC_VIEW);
};

/**
 * Liste les membres de la famille de l'utilisateur courant pour un sexe donné.
 */
exports.getMembersBySex = async (userId, sexe) => {
    const user = await helpers.findUserOrThrow(userId);

    return repositories.findMembersBySexAndFamily(sexe, user.id_famille, views.MEMBER_PUBLIC_VIEW);
};

/**
 * Récupère les informations du membre rattaché à l'utilisateur courant.
 */
exports.getUserMemberInfo = async (userId) => {
    const user = await helpers.findUserOrThrow(userId);

    const member = await repositories.findMemberById(user.id_membre, views.MEMBER_PUBLIC_VIEW);

    rules.ensureMemberInfoFound(member);

    const details = await helpers.buildMemberDetails(member, user);

    return {
        message: constants.MESSAGES.MEMBER.FOUND,
        details,
    };
};

/**
 * Récupère les détails d'un membre par son identifiant.
 */
exports.getMemberDetails = async (requesterId, memberId) => {
    const member = await repositories.findMemberById(memberId, views.MEMBER_PUBLIC_VIEW);

    rules.ensureMemberFound(member);

    const requester = await helpers.findUserOrThrow(requesterId);
    const details = await helpers.buildMemberDetails(member, requester);

    return {
        message: constants.MESSAGES.MEMBER.FOUND,
        data: details,
    };
};

/**
 * Met à jour un membre par son identifiant et son lien éventuel.
 */
exports.updateMember = async (memberId, data) => {
    const plan = helpers.prepareMemberUpdate(data);
    const updatedMember = await helpers.updateMemberFromPlan(memberId, plan);

    await helpers.updateMemberLink(memberId, plan.type_de_lien);

    return {
        message: constants.MESSAGES.MEMBER.UPDATED,
        member_info: updatedMember,
    };
};

/**
 * Met à jour le profil membre de l'utilisateur courant.
 */
exports.updateUserMemberProfile = async (userId, data) => {
    const user = await helpers.findUserOrThrow(userId);

    const plan = helpers.prepareMemberUpdate(data);

    await helpers.updateMemberFromPlan(user.id_membre, plan);
    await helpers.updateMemberLink(user.id_membre, plan.type_de_lien);

    return { message: constants.MESSAGES.MEMBER.PROFILE_UPDATED };
};

/**
 * Met à jour le profil membre de l'administrateur courant.
 */
exports.updateAdminMemberProfile = async (userId, data) => {
    const user = await helpers.findUserOrThrow(userId);

    const plan = helpers.prepareMemberUpdate(data);

    await helpers.updateMemberFromPlan(user.id_membre, plan);

    return { message: constants.MESSAGES.MEMBER.PROFILE_UPDATED };
};
