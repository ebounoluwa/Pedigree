const { ROLES, MESSAGES } = require('../constants');
const builders = require('../builders');
const repositories = require('../repositories');
const rules = require('../rules');
const utils = require('../utils');
const views = require('../views');

/**
 * Prépare les données d'inscription : normalisation, hash, rôle et famille.
 */
exports.prepareRegistration = async (data) => {
    const familyId = data.idFamille || (data.newFamille && data.newFamille._id);
    const family = familyId
        ? await repositories.findFamilyById(familyId, views.FAMILY_PUBLIC_VIEW)
        : null;
    rules.ensureFamilyFound(family);

    const famOwner = !family.id_creator;
    const userPayload = builders.buildUserCreatePayload({
        nom: utils.upper(data.nom),
        prenom: utils.upper(data.prenom),
        email: data.email,
        role: famOwner ? ROLES.ADMIN : ROLES.USER,
        sexe: data.sexe,
        mot_de_passe: await utils.hash(data.mot_de_passe),
        date_de_naissance: data.date_de_naissance,
        id_famille: family._id,
    });

    return { fam_owner: famOwner, userPayload, familyId: family._id };
};

/**
 * Rattache l'utilisateur créé comme propriétaire de sa famille si nécessaire.
 */
exports.finalizeRegistration = async (plan, user) => {
    if (plan.fam_owner) {
        await repositories.setFamilyCreator(plan.familyId, user._id);
    }
};

/**
 * Construit la réponse d'authentification à partir de l'utilisateur trouvé.
 */
exports.buildAuthResponse = (user) => {
    const publicUser = builders.buildPublicUser(user);
    const data = utils.generateToken(publicUser);

    return {
        message: MESSAGES.AUTH.LOGGED_IN,
        data,
        utilisateur: publicUser,
        fam_owner: user.role === ROLES.ADMIN,
    };
};
