const helpers = require('../helpers');
const repositories = require('../repositories');
const views = require('../views');

/**
 * Crée une famille si elle n'existe pas déjà, sinon renvoie son identifiant.
 */
exports.createFamily = async (data) => {
    const familyPayload = helpers.prepareFamilyCreation(data);

    const existingFamily = await repositories.findFamilyByAttributes(
        familyPayload,
        views.FAMILY_PUBLIC_VIEW
    );

    return helpers.finalizeFamilyCreation(existingFamily, familyPayload);
};

/**
 * Liste toutes les familles enregistrées.
 */
exports.listFamilies = () => {
    return repositories.findFamilies(views.FAMILY_PUBLIC_VIEW);
};
