/**
 * Assemble les données de famille nécessaires au rattachement du propriétaire.
 */
const buildFamilyPayload = ({ family_name, ethnicity, country, village }) => {
    return {
        family_name,
        ethnicity,
        country,
        village,
    };
};

module.exports = { buildFamilyPayload };
