const { Member, User, Link } = require('../models');

/**
 * Agrège les membres, leurs relations, leur utilisateur et leur lien pour une famille.
 */
const memberRelationLookup = (localField, as) => [
    {
        $lookup: {
            from: Member.collection.name,
            localField,
            foreignField: '_id',
            as,
        },
    },
    {
        $unwind: {
            path: `$${as}`,
            preserveNullAndEmptyArrays: true,
        },
    },
];

exports.aggregateFamilyTree = (familyId) =>
    Member.aggregate([
        { $match: { id_famille: familyId } },
        ...memberRelationLookup('id_pere', 'pere'),
        ...memberRelationLookup('id_mere', 'mere'),
        ...memberRelationLookup('id_conjoint', 'conjoint'),
        {
            $lookup: {
                from: User.collection.name,
                localField: 'id_user',
                foreignField: '_id',
                as: 'user',
            },
        },
        { $unwind: '$user' },
        {
            $lookup: {
                from: Link.collection.name,
                localField: '_id',
                foreignField: 'id_membre',
                as: 'lien',
            },
        },
        {
            $unwind: {
                path: '$lien',
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $project: {
                id_pere: 0,
                id_mere: 0,
                id_user: 0,
                id_conjoint: 0,
                'user.mot_de_passe': 0,
            },
        },
    ]);
