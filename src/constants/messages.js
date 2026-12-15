exports.MESSAGES = {
    AUTH: {
        REGISTERED: 'Utilisateur enregistré avec succès',
        LOGGED_IN: 'Connexion réussie',
        EMAIL_INVALID: "L'email est invalide",
        PASSWORD_INVALID: 'Mot de passe incorrect',
        EMAIL_EXISTS: 'Cet e-mail existe déjà',
        INVALID_TOKEN: 'Jeton invalide',
        UNAUTHORIZED: 'Accès refusé. Aucun jeton valide fourni',
        FORBIDDEN: 'Accès refusé, vous ne disposez pas des autorisations nécessaires',
    },
    USER: {
        NOT_FOUND: 'Utilisateur non trouvé',
        UPDATED: 'Utilisateur modifié avec succès',
        FAMILY_NOT_FOUND: 'Famille introuvable',
        FAMILY_OWNER_NOT_FOUND: 'Propriétaire de famille introuvable',
    },
    MEMBER: {
        CREATED: 'Membre enregistré avec succès',
        ADDED: 'Vous avez été ajouter comme membre avec succès',
        ALREADY_EXISTS: 'Cette personne est déja membre de la famille',
        UPDATED: 'Membre modifié avec succès',
        PROFILE_UPDATED: 'Informations modifiées avec succès',
        FOUND: 'Membre trouvé avec succès',
        NOT_FOUND: 'Membre non trouvé',
        INFO_NOT_FOUND: 'Informations non trouvé',
        LINK_NOT_FOUND: 'Lien non modifié',
    },
    FAMILY: {
        CREATED: 'Famille créer avec succès',
        EXISTS: 'Cette famille existe Déja',
    },
    COMMON: {
        INTERNAL_ERROR: 'Erreur interne du serveur',
        NOT_FOUND: 'Route introuvable',
        VALIDATION_ERROR: 'Données invalides',
    },
};
