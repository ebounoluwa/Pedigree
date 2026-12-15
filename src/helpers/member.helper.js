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
    'signe_du_fa',
];

const filterDefined = (data) =>
    Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));

const pickOptionalFields = (data) => {
    const picked = {};
    OPTIONAL_MEMBER_FIELDS.forEach((field) => {
        if (data[field] !== undefined) {
            picked[field] = data[field];
        }
    });
    return picked;
};

const normalizeMemberData = (data) => ({
    ...data,
    nom: utils.upper(data.nom),
    prenom: utils.upper(data.prenom),
    groupe_sanguin: utils.upper(data.groupe_sanguin),
    electrophorese: utils.upper(data.electrophorese),
});

const buildMemberCreateData = (normalized, user) =>
    builders.buildMemberCreatePayload(
        filterDefined({
            nom: normalized.nom,
            prenom: normalized.prenom,
            sexe: normalized.sexe,
            date_de_naissance: normalized.date_de_naissance,
            groupe_sanguin: normalized.groupe_sanguin,
            electrophorese: normalized.electrophorese,
            id_user: user._id,
            id_famille: user.id_famille,
            ...pickOptionalFields(normalized),
        })
    );

const findMemberRelation = (memberId) => {
    if (memberId == null) {
        return null;
    }
    return repositories.findMemberById(memberId, views.MEMBER_PUBLIC_VIEW);
};

const toDateString = (date) => (date ? new Date(date).toDateString() : null);

const isSameIdentity = (identity, member) =>
    identity.nom === member.nom &&
    identity.prenom === member.prenom &&
    toDateString(identity.date_de_naissance) === toDateString(member.date_de_naissance);

/**
 * Prépare la création d'un membre avec détection de doublon par sexe.
 */
exports.prepareMemberCreation = (data, user) => {
    const normalized = normalizeMemberData(data);
    const criteria = filterDefined({
        nom: normalized.nom,
        prenom: normalized.prenom,
        date_de_naissance: normalized.date_de_naissance,
        sexe: normalized.sexe,
        groupe_sanguin: normalized.groupe_sanguin,
        electrophorese: normalized.electrophorese,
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
    const criteria = filterDefined({
        nom: normalized.nom,
        prenom: normalized.prenom,
        date_de_naissance: normalized.date_de_naissance,
        groupe_sanguin: normalized.groupe_sanguin,
        electrophorese: normalized.electrophorese,
    });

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
    return {
        memberPayload: builders.buildMemberUpdatePayload(filterDefined(memberData)),
        type_de_lien,
    };
};

/**
 * Met à jour le lien du membre uniquement lorsqu'un type de lien est fourni.
 */
exports.updateMemberLink = async (memberId, typeDeLien) => {
    if (!typeDeLien) {
        return null;
    }
    const updatedLink = await repositories.updateLinkTypeByMemberId(memberId, typeDeLien);
    rules.ensureLinkFound(updatedLink);
    return updatedLink;
};

/**
 * Assemble les détails d'un membre avec ses relations et son signe si nécessaire.
 */
exports.buildMemberDetails = async (member, requesterId) => {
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

    const identity = await repositories.findUserById(requesterId, views.USER_PUBLIC_VIEW);
    rules.ensureUserFound(identity);

    if (isSameIdentity(identity, member)) {
        details.signe_du_fa = member.signe_du_fa;
    }

    return details;
};
