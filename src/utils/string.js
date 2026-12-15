/**
 * Met une chaîne en majuscules, sans modifier les valeurs non textuelles.
 */
exports.upper = (value) => {
    if (typeof value !== 'string') {
        return value;
    }

    return value.toUpperCase();
};
