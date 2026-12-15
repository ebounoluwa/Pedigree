const builders = require('../builders');
const repositories = require('../repositories');
const rules = require('../rules');
const utils = require('../utils');
const views = require('../views');

const OPTIONAL_MEMBER_FIELDS = [
    'statut_matrimonial',
    'id_conjoint',
    'id_pere',
    'id_mere',
    'profession',
    'religion',
    'religion_name',
    'id_arbre',
    'signe_du_fa',
];

const filterDefined = (data) => {
    const filled = {};

    Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
            filled[key] = value;
        }
    });

    return filled;
};

const pickOptionalFields = (data) => {
    const picked = {};

    for (const field of OPTIONAL_MEMBER_FIELDS) {
        if (data[field] !== undefined) {
            picked[field] = data[field];
        }
    }

    return picked;
};

const normalizeMemberData = (data) => {
    return {
        ...data,
        nom: utils.upper(data.nom),
        prenom: utils.upper(data.prenom),
        groupe_sanguin: utils.upper(data.groupe_sanguin),
        electrophorese: utils.upper(data.electrophorese),
    };
};

const buildMemberCreateData = (normalized, user) => {
    const payload = {
        nom: normalized.nom,
        prenom: normalized.prenom,
        sexe: normalized.sexe,
        date_de_naissance: normalized.date_de_naissance,
        groupe_sanguin: normalized.groupe_sanguin,
        electrophorese: normalized.electrophorese,
        id_user: user._id,
        id_famille: user.id_famille,
        ...pickOptionalFields(normalized),
    };

    return filterDefined(payload);
};

const findMemberRelation = (memberId) => {
    if (memberId == null) {
        return null;
    }

    return repositories.findMemberById(memberId, views.MEMBER_PUBLIC_VIEW);
};

const toDateString = (date) => {
    if (!date) {
        return null;
    }

    return new Date(date).toDateString();
};

const isSameIdentity = (identity, member) => {
    const sameName = identity.nom === member.nom;
    const sameFirstName = identity.prenom === member.prenom;
    const sameBirthDate =
        toDateString(identity.date_de_naissance) === toDateString(member.date_de_naissance);

    return sameName && sameFirstName && sameBirthDate;
};

const buildMemberCriteria = (normalized) => {
    return filterDefined({
        nom: normalized.nom,
        prenom: normalized.prenom,
        date_de_naissance: normalized.date_de_naissance,
        groupe_sanguin: normalized.groupe_sanguin,
        electrophorese: normalized.electrophorese,
    });
};

/**
 * Prépare la création d'un membre avec détection de doublon par sexe.
 */
exports.prepareMemberCreation = (data, user) => {
    const normalized = normalizeMemberData(data);

    const criteria = filterDefined({
        ...buildMemberCriteria(normalized),
        sexe: normalized.sexe,
    });

    return {
        criteria,
        memberPayload: buildMemberCreateData(normalized, user),
        type_de_lien: normalized.type_de_lien,
    };
};

/**
 * Prépare la création d'un membre pour l'administrateur sans critère de sexe.
 */
exports.prepareAdminSelfMember = (data, user) => {
    const normalized = normalizeMemberData(data);
    const criteria = buildMemberCriteria(normalized);

    return {
        criteria,
        memberPayload: buildMemberCreateData(normalized, user),
    };
};

/**
 * Prépare la mise à jour d'un membre en séparant le type de lien.
 */
exports.prepareMemberUpdate = (data) => {
    const { type_de_lien, ...memberData } = data;
    const memberPayload = filterDefined(memberData);

    return {
        memberPayload,
        type_de_lien,
    };
};

/**
 * Crée un membre si aucun membre correspondant n'existe déjà.
 */
exports.createUniqueMember = async (plan) => {
    const existing = await repositories.findMemberByCriteria(
        plan.criteria,
        views.MEMBER_PUBLIC_VIEW
    );

    rules.ensureMemberNotExists(existing);

    return repositories.createMember(plan.memberPayload, views.MEMBER_PUBLIC_VIEW);
};

/**
 * Met à jour un membre à partir d'un plan et vérifie qu'il existe.
 */
exports.updateMemberFromPlan = async (memberId, plan) => {
    const updatedMember = await repositories.updateMemberById(
        memberId,
        plan.memberPayload,
        views.MEMBER_PUBLIC_VIEW
    );

    rules.ensureMemberFound(updatedMember);

    return updatedMember;
};

/**
 * Rattache un membre à l'utilisateur courant.
 */
exports.attachMemberToUser = async (userId, memberId) => {
    const payload = builders.buildUserMemberLinkPayload(memberId);

    await repositories.updateUserById(userId, payload, views.USER_PUBLIC_VIEW);
};

/**
 * Crée le lien entre un membre et un utilisateur.
 */
exports.createMemberLink = async (memberId, userId, typeDeLien) => {
    const payload = builders.buildMemberLinkPayload(memberId, userId, typeDeLien);

    await repositories.createLink(payload);
};

/**
 * Met à jour le lien du membre uniquement lorsqu'un type de lien est fourni.
 */
exports.updateMemberLink = async (memberId, typeDeLien) => {
    if (!typeDeLien) {
        return;
    }

    const updatedLink = await repositories.updateLinkTypeByMemberId(memberId, typeDeLien);

    rules.ensureLinkFound(updatedLink);
};

/**
 * Assemble les détails d'un membre avec ses relations et son signe si nécessaire.
 */
exports.buildMemberDetails = async (member, requester) => {
    const details = builders.buildMemberDetails(member);

    const conjoint = await findMemberRelation(member.id_conjoint);
    if (conjoint) {
        details.conjoint = builders.buildMemberContact(conjoint);
    }

    const pere = await findMemberRelation(member.id_pere);
    if (pere) {
        details['père'] = pere;
    }

    const mere = await findMemberRelation(member.id_mere);
    if (mere) {
        details['mère'] = mere;
    }

    if (isSameIdentity(requester, member)) {
        details.signe_du_fa = member.signe_du_fa;
    }

    return details;
};
