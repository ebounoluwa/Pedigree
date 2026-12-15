const { User } = require('../models');

/**
 * Recherche un utilisateur par email avec la projection fournie.
 */
exports.findUserByEmail = (email, select = {}) => {
    return User.findOne({ email }).select(select).lean();
};

/**
 * Recherche un utilisateur par identifiant avec la projection fournie.
 */
exports.findUserById = (id, select = {}) => {
    return User.findById(id).select(select).lean();
};

/**
 * Crée un utilisateur puis le relit avec la projection fournie.
 */
exports.createUser = async (data, select = {}) => {
    const created = await User.create(data);

    return User.findById(created._id).select(select).lean();
};

/**
 * Liste tous les utilisateurs avec la projection fournie.
 */
exports.findUsers = (select = {}) => {
    return User.find().select(select).lean();
};

/**
 * Met à jour un utilisateur par email et le relit avec la projection fournie.
 */
exports.updateUserByEmail = (email, data, select = {}) => {
    return User.findOneAndUpdate({ email }, { $set: data }, { new: true, runValidators: true })
        .select(select)
        .lean();
};

/**
 * Met à jour un utilisateur par identifiant et le relit avec la projection fournie.
 */
exports.updateUserById = (id, data, select = {}) => {
    return User.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true })
        .select(select)
        .lean();
};
