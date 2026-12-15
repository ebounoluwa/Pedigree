const Joi = require('joi');

exports.createFamilySchema = Joi.object({
    family_name: Joi.string().required().messages({
        'any.required': 'Veuillez renseigner votre nom de famille',
        'string.empty': 'Veuillez renseigner votre nom de famille',
        'string.base': 'Veuillez renseigner votre nom de famille',
    }),
    ethnicity: Joi.string().required().messages({
        'any.required': 'Votre origine ethnique est requise pour plus de précision',
        'string.empty': 'Votre origine ethnique est requise pour plus de précision',
        'string.base': 'Votre origine ethnique est requise pour plus de précision',
    }),
    country: Joi.string().required().messages({
        'any.required': 'Veuillez renseigner votre pays de provenance',
        'string.empty': 'Veuillez renseigner votre pays de provenance',
        'string.base': 'Veuillez renseigner votre pays de provenance',
    }),
    village: Joi.string().required().messages({
        'any.required': 'Votre village est requis pour plus de précision',
        'string.empty': 'Votre village est requis pour plus de précision',
        'string.base': 'Votre village est requis pour plus de précision',
    }),
    id_creator: Joi.string().allow('', null),
}).messages({
    'object.unknown': "Le champ {{#label}} n'est pas autorisé",
});
