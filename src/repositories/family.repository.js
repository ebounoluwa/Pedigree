const { Family } = require('../models');

/**
 * Rattache le propriétaire à une famille identifiée par son identifiant.
 */
exports.setFamilyCreator = (familyId, creatorId) => {
    return Family.updateOne({ _id: familyId }, { $set: { id_creator: creatorId } });
};

/**
 * Recherche une famille par nom et identifiant avec la projection fournie.
 */
exports.findFamilyByNameAndId = (familyName, familyId, select = {}) => {
    return Family.findOne({ family_name: familyName, _id: familyId }).select(select).lean();
};

/**
 * Recherche une famille par identifiant avec la projection fournie.
 */
exports.findFamilyById = (familyId, select = {}) => {
    return Family.findById(familyId).select(select).lean();
};

/**
 * Recherche une famille correspondant aux attributs fournis avec la projection fournie.
 */
exports.findFamilyByAttributes = (attributes, select = {}) => {
    return Family.findOne(attributes).select(select).lean();
};

/**
 * Liste toutes les familles avec la projection fournie.
 */
exports.findFamilies = (select = {}) => {
    return Family.find().select(select).lean();
};

/**
 * Crée une famille puis la relit avec la projection fournie.
 */
exports.createFamily = async (data, select = {}) => {
    const created = await Family.create(data);

    return Family.findById(created._id).select(select).lean();
};
