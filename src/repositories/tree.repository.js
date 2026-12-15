const { Member } = require('../models');

/**
 * Agrège les membres, leurs relations, leur utilisateur et leur lien pour une famille.
 */
exports.aggregateFamilyTree = (familyId) =>
    Member.aggregate([
        {
            $match: {
                id_famille: familyId,
            },
        },
        {
            $lookup: {
                from: 'membres',
                let: {
                    idpere: '$id_pere',
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $eq: ['$_id', '$$idpere'],
                            },
                        },
                    },
                ],
                as: 'pere',
            },
        },
        {
            $unwind: {
                path: '$pere',
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $lookup: {
                from: 'membres',
                let: {
                    idmere: '$id_mere',
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $eq: ['$_id', '$$idmere'],
                            },
                        },
                    },
                ],
                as: 'mere',
            },
        },
        {
            $unwind: {
                path: '$mere',
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $lookup: {
                from: 'membres',
                let: {
                    idconjoint: '$id_conjoint',
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $eq: ['$_id', '$$idconjoint'],
                            },
                        },
                    },
                ],
                as: 'conjoint',
            },
        },
        {
            $unwind: {
                path: '$conjoint',
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $lookup: {
                from: 'users',
                let: {
                    iduser: '$id_user',
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $eq: ['$_id', '$$iduser'],
                            },
                        },
                    },
                ],
                as: 'user',
            },
        },
        {
            $unwind: '$user',
        },
        {
            $lookup: {
                from: 'liens',
                let: {
                    idmembre: '$_id',
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [{ $eq: ['$id_membre', '$$idmembre'] }],
                            },
                        },
                    },
                ],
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
            },
        },
    ]);
