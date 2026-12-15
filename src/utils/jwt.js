const jwt = require('jsonwebtoken');

const TOKEN_EXPIRATION = '12h';

/**
 * Génère un jeton JWT signé pour l'identité fournie.
 */
exports.generateToken = (identity) => {
    const token = jwt.sign({ identity }, process.env.JWT_SECRET, {
        expiresIn: TOKEN_EXPIRATION,
    });
    const decoded = jwt.decode(token);

    return {
        token,
        expiresIn: TOKEN_EXPIRATION,
        expirationTime: new Date(decoded.exp * 1000),
    };
};

/**
 * Vérifie un jeton JWT et renvoie son contenu décodé.
 */
exports.verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};
