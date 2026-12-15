const { Member } = require('../models');

/**
 * Recherche un membre par identifiant avec la projection fournie.
 */
exports.findMemberById = (id, select = {}) => Member.findById(id).select(select).lean();

/**
 * Recherche le premier membre correspondant aux critères avec la projection fournie.
 */
exports.findMemberByCriteria = (criteria, select = {}) =>
    Member.findOne(criteria).select(select).lean();

/**
 * Liste les membres d'une famille avec la projection fournie.
 */
exports.findMembersByFamilyId = (familyId, select = {}) =>
    Member.find({ id_famille: familyId }).select(select).lean();

/**
 * Liste les membres d'une famille pour un sexe donné avec la projection fournie.
 */
exports.findMembersBySexAndFamily = (sexe, familyId, select = {}) =>
    Member.find({ sexe, id_famille: familyId }).select(select).lean();

/**
 * Crée un membre puis le relit avec la projection fournie.
 */
exports.createMember = async (data, select = {}) => {
    const created = await Member.create(data);
    return Member.findById(created._id).select(select).lean();
};

/**
 * Met à jour un membre par identifiant et le relit avec la projection fournie.
 */
exports.updateMemberById = (id, data, select = {}) =>
    Member.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true })
        .select(select)
        .lean();
