const argon2 = require('argon2');

/**
 * Hache un mot de passe en clair avec Argon2id.
 */
exports.hash = (plainPassword) => {
    return argon2.hash(plainPassword);
};

/**
 * Compare un mot de passe en clair à son hash Argon2id.
 */
exports.verify = (plainPassword, passwordHash) => {
    return argon2.verify(passwordHash, plainPassword);
};
