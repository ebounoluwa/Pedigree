/**
 * Assemble le payload de création du lien d'un membre à un utilisateur.
 */
const buildMemberLinkPayload = (memberId, userId, typeDeLien) => {
    return {
        id_membre: memberId,
        id_user: userId,
        type_de_lien: typeDeLien,
    };
};

/**
 * Assemble les champs de détail exposés d'un membre.
 */
const buildMemberDetails = ({
    nom,
    prenom,
    sexe,
    date_de_naissance,
    statut_matrimonial,
    profession,
    religion,
    religion_name,
    groupe_sanguin,
    electrophorese,
}) => {
    return {
        nom,
        prenom,
        sexe,
        date_de_naissance,
        statut_matrimonial,
        profession,
        religion,
        religion_name,
        groupe_sanguin,
        electrophorese,
    };
};

/**
 * Assemble le résumé de contact d'un membre lié.
 */
const buildMemberContact = (member) => {
    return {
        nom: member.nom,
        prenom: member.prenom,
        id: member._id,
    };
};

module.exports = {
    buildMemberLinkPayload,
    buildMemberDetails,
    buildMemberContact,
};
