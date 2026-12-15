const builders = require('../builders');
const constants = require('../constants');
const repositories = require('../repositories');
const utils = require('../utils');
const views = require('../views');

/**
 * Prépare les données normalisées de création d'une famille.
 */
exports.prepareFamilyCreation = (data) => {
    const normalized = {
        family_name: utils.upper(data.family_name),
        ethnicity: utils.upper(data.ethnicity),
        country: utils.upper(data.country),
        village: utils.upper(data.village),
    };

    return builders.buildFamilyPayload(normalized);
};

/**
 * Retourne la famille existante ou crée la nouvelle famille.
 */
exports.finalizeFamilyCreation = async (existingFamily, familyPayload) => {
    if (existingFamily) {
        return {
            message: constants.MESSAGES.FAMILY.EXISTS,
            family_name: familyPayload.family_name,
            fam_exist: true,
            idFamille: existingFamily._id,
        };
    }

    const newFamille = await repositories.createFamily(familyPayload, views.FAMILY_PUBLIC_VIEW);

    return {
        message: constants.MESSAGES.FAMILY.CREATED,
        newFamille,
        fam_exist: false,
    };
};
