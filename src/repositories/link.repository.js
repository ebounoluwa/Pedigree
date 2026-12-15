const { Link } = require('../models');

/**
 * Crée un lien rattaché à un membre et un utilisateur.
 */
exports.createLink = (data) => {
    return Link.create(data);
};

/**
 * Met à jour le type de lien associé à un membre.
 */
exports.updateLinkTypeByMemberId = (memberId, typeDeLien, select = {}) => {
    return Link.findOneAndUpdate(
        { id_membre: memberId },
        { $set: { type_de_lien: typeDeLien } },
        { new: true, runValidators: true }
    )
        .select(select)
        .lean();
};
