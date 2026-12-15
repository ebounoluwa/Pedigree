const router = require('express').Router();
const controllers = require('../controllers');
const validators = require('../validators');
const middlewares = require('../middlewares');
const constants = require('../constants');

// Routes membre de l'utilisateur
router.post(
    '/user/member/new-member',
    middlewares.authMiddleware,
    middlewares.validate(validators.createMemberSchema),
    controllers.addUserAsMember
);
router.get('/user/member/user-info', middlewares.authMiddleware, controllers.getUserMemberInfo);
router.put(
    '/user/member/modify-profile',
    middlewares.authMiddleware,
    middlewares.validate(validators.updateMemberSchema),
    controllers.updateUserMemberProfile
);
router.get('/user/member/tous', middlewares.authMiddleware, controllers.listFamilyMembers);

// Routes membre de l'administrateur
router.put(
    '/admin/member/modifier/:id',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN),
    middlewares.validate(validators.memberIdParamsSchema, 'params'),
    middlewares.validate(validators.updateMemberSchema),
    controllers.updateMember
);
router.put(
    '/admin/member/modify-profile-admin',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN),
    middlewares.validate(validators.updateMemberSchema),
    controllers.updateAdminMemberProfile
);
router.post(
    '/admin/member/ajouter',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN),
    middlewares.validate(validators.createMemberSchema),
    controllers.addMember
);
router.post(
    '/admin/member/new-member',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN),
    middlewares.validate(validators.addAdminAsMemberSchema),
    controllers.addAdminAsMember
);
router.get(
    '/admin/member/details/:id',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN),
    middlewares.validate(validators.memberIdParamsSchema, 'params'),
    controllers.getMemberDetails
);

// Route utilitaire des membres par sexe
router.get(
    '/utils/recuperer/:sexe',
    middlewares.authMiddleware,
    middlewares.validate(validators.memberSexeParamsSchema, 'params'),
    controllers.getMembersBySex
);

module.exports = router;
