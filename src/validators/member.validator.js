const Joi = require('joi');
const { SEXES, TYPES_LIENS, MARITAL_STATUSES, RELIGIONS } = require('../constants');

const optionalId = (label) =>
    Joi.string()
        .allow('', null)
        .messages({
            'string.base': `${label} doit être une chaîne de caractères`,
        });

const optionalString = (label) =>
    Joi.string()
        .allow('')
        .messages({
            'string.base': `${label} doit être une chaîne de caractères`,
        });

const memberUpdateFields = {
    nom: optionalString('Le nom'),
    prenom: optionalString('Le prénom'),
    sexe: Joi.string()
        .valid(...SEXES)
        .messages({
            'any.only': `Le genre doit être ${SEXES.join(' ou ')}`,
            'string.base': `Le genre doit être ${SEXES.join(' ou ')}`,
        }),
    date_de_naissance: Joi.date().messages({
        'date.base': 'La date de naissance est invalide',
        'date.empty': 'La date de naissance est requise',
    }),
    statut_matrimonial: Joi.string()
        .valid(...MARITAL_STATUSES)
        .allow('', null)
        .messages({
            'any.only': `Le statut matrimonial doit être ${MARITAL_STATUSES.join(', ')}`,
            'string.base': `Le statut matrimonial doit être ${MARITAL_STATUSES.join(', ')}`,
        }),
    id_conjoint: optionalId("L'identifiant du conjoint"),
    id_pere: optionalId("L'identifiant du père"),
    id_mere: optionalId("L'identifiant de la mère"),
    profession: optionalString('La profession'),
    religion: optionalString('La religion'),
    religion_name: optionalId('La confession'),
    signe_du_fa: optionalString('Le signe du fa'),
    groupe_sanguin: optionalString('Le groupe sanguin'),
    electrophorese: optionalString("L'électrophorèse"),
    id_arbre: optionalId("L'identifiant de l'arbre"),
    type_de_lien: Joi.string()
        .valid(...TYPES_LIENS)
        .allow('', null)
        .messages({
            'any.only': `Le type de lien doit être ${TYPES_LIENS.join(', ')}`,
            'string.base': `Le type de lien doit être ${TYPES_LIENS.join(', ')}`,
        }),
};

exports.createMemberSchema = Joi.object({
    ...memberUpdateFields,
    nom: Joi.string().required().messages({
        'any.required': 'Le nom est requis',
        'string.empty': 'Le nom est requis',
        'string.base': 'Le nom est requis',
    }),
    prenom: Joi.string().required().messages({
        'any.required': 'Le prénom est requis',
        'string.empty': 'Le prénom est requis',
        'string.base': 'Le prénom est requis',
    }),
    sexe: Joi.string()
        .valid(...SEXES)
        .required()
        .messages({
            'any.required': 'Le genre est requis',
            'any.only': `Le genre doit être ${SEXES.join(' ou ')}`,
            'string.base': `Le genre doit être ${SEXES.join(' ou ')}`,
        }),
    date_de_naissance: Joi.date().required().messages({
        'any.required': 'La date de naissance est requise',
        'date.base': 'La date de naissance est invalide',
        'date.empty': 'La date de naissance est requise',
    }),
    groupe_sanguin: Joi.string().required().messages({
        'any.required': 'Le groupe sanguin est requis',
        'string.empty': 'Le groupe sanguin est requis',
        'string.base': 'Le groupe sanguin est requis',
    }),
    electrophorese: Joi.string().required().messages({
        'any.required': 'Votre électrophorèse est requise',
        'string.empty': 'Votre électrophorèse est requise',
        'string.base': 'Votre électrophorèse est requise',
    }),
    type_de_lien: Joi.string()
        .valid(...TYPES_LIENS)
        .required()
        .messages({
            'any.required': 'Le type de lien est requis',
            'any.only': `Le type de lien doit être ${TYPES_LIENS.join(', ')}`,
            'string.base': `Le type de lien doit être ${TYPES_LIENS.join(', ')}`,
        }),
    religion_name: optionalId('La confession'),
    famille_id: optionalId('La famille'),
}).messages({
    'object.unknown': "Le champ {{#label}} n'est pas autorisé",
});

exports.addAdminAsMemberSchema = Joi.object({
    ...memberUpdateFields,
    nom: Joi.string().required().messages({
        'any.required': 'Le nom est requis',
        'string.empty': 'Le nom est requis',
        'string.base': 'Le nom est requis',
    }),
    prenom: Joi.string().required().messages({
        'any.required': 'Le prénom est requis',
        'string.empty': 'Le prénom est requis',
        'string.base': 'Le prénom est requis',
    }),
    sexe: Joi.string()
        .valid(...SEXES)
        .required()
        .messages({
            'any.required': 'Le genre est requis',
            'any.only': `Le genre doit être ${SEXES.join(' ou ')}`,
            'string.base': `Le genre doit être ${SEXES.join(' ou ')}`,
        }),
    date_de_naissance: Joi.date()
        .default(() => new Date())
        .messages({
            'date.base': 'La date de naissance est invalide',
            'date.empty': 'La date de naissance est requise',
        }),
    religion: Joi.string()
        .valid(...RELIGIONS)
        .allow('', null)
        .messages({
            'any.only': `La religion doit être ${RELIGIONS.join(', ')}`,
            'string.base': `La religion doit être ${RELIGIONS.join(', ')}`,
        }),
    groupe_sanguin: optionalString('Le groupe sanguin'),
    electrophorese: optionalString("L'électrophorèse"),
    famille_id: optionalId('La famille'),
}).messages({
    'object.unknown': "Le champ {{#label}} n'est pas autorisé",
});

exports.updateMemberSchema = Joi.object({
    ...memberUpdateFields,
    famille_id: optionalId('La famille'),
}).messages({
    'object.unknown': "Le champ {{#label}} n'est pas autorisé",
});

exports.memberIdParamsSchema = Joi.object({
    id: Joi.string().hex().length(24).required().messages({
        'any.required': "L'identifiant du membre est requis",
        'string.hex': 'Identifiant de membre invalide',
        'string.length': 'Identifiant de membre invalide',
        'string.base': 'Identifiant de membre invalide',
    }),
});

exports.memberSexeParamsSchema = Joi.object({
    sexe: Joi.string()
        .valid(...SEXES)
        .required()
        .messages({
            'any.required': 'Le genre est requis',
            'any.only': `Le genre doit être ${SEXES.join(' ou ')}`,
            'string.empty': 'Le genre est requis',
            'string.base': `Le genre doit être ${SEXES.join(' ou ')}`,
        }),
});
