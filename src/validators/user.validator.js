const Joi = require('joi');
const { ROLES, SEXES } = require('../constants');

exports.updateUserSchema = Joi.object({
    nom: Joi.string().messages({
        'string.base': 'Le nom doit être une chaîne de caractères',
        'string.empty': 'Le nom ne peut pas être vide',
    }),
    prenom: Joi.string().messages({
        'string.base': 'Le prénom doit être une chaîne de caractères',
        'string.empty': 'Le prénom ne peut pas être vide',
    }),
    email: Joi.string().email().messages({
        'string.email': "L'email est invalide",
        'string.empty': "L'email ne peut pas être vide",
        'string.base': "L'email doit être une chaîne de caractères",
    }),
    role: Joi.string()
        .valid(...Object.values(ROLES))
        .messages({
            'any.only': `Le rôle doit être ${Object.values(ROLES).join(' ou ')}`,
            'string.base': `Le rôle doit être ${Object.values(ROLES).join(' ou ')}`,
        }),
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
    mot_de_passe: Joi.string().min(6).messages({
        'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
        'string.empty': 'Le mot de passe ne peut pas être vide',
        'string.base': 'Le mot de passe doit être une chaîne de caractères',
    }),
    id_famille: Joi.string().allow('', null).messages({
        'string.base': "L'identifiant de famille doit être une chaîne de caractères",
    }),
    id_membre: Joi.string().allow('', null).messages({
        'string.base': "L'identifiant de membre doit être une chaîne de caractères",
    }),
})
    .min(1)
    .messages({
        'object.min': 'Au moins un champ doit être fourni pour la modification',
        'object.unknown': "Le champ {{#label}} n'est pas autorisé",
    });

exports.updateUserParamsSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': "L'email est invalide",
        'any.required': "L'email est requis",
        'string.empty': "L'email est requis",
        'string.base': "L'email est requis",
    }),
});
