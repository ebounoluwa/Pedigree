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
    middlewares.asyncHandler(controllers.addUserAsMember)
);
router.get(
    '/user/member/user-info',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.getUserMemberInfo)
);
router.put(
    '/user/member/modify-profile',
    middlewares.authMiddleware,
    middlewares.validate(validators.updateMemberSchema),
    middlewares.asyncHandler(controllers.updateUserMemberProfile)
);
router.get(
    '/user/member/tous',
    middlewares.authMiddleware,
    middlewares.asyncHandler(controllers.listFamilyMembers)
);

// Routes membre de l'administrateur
router.use(
    '/admin/member',
    middlewares.authMiddleware,
    middlewares.authorize(constants.ROLES.ADMIN)
);

router.put(
    '/admin/member/modifier/:id',
    middlewares.validate(validators.memberIdParamsSchema, 'params'),
    middlewares.validate(validators.updateMemberSchema),
    middlewares.asyncHandler(controllers.updateMember)
);
router.put(
    '/admin/member/modify-profile-admin',
    middlewares.validate(validators.updateMemberSchema),
    middlewares.asyncHandler(controllers.updateAdminMemberProfile)
);
router.post(
    '/admin/member/ajouter',
    middlewares.validate(validators.createMemberSchema),
    middlewares.asyncHandler(controllers.addMember)
);
router.post(
    '/admin/member/new-member',
    middlewares.validate(validators.addAdminAsMemberSchema),
    middlewares.asyncHandler(controllers.addAdminAsMember)
);
router.get(
    '/admin/member/details/:id',
    middlewares.validate(validators.memberIdParamsSchema, 'params'),
    middlewares.asyncHandler(controllers.getMemberDetails)
);

// Route utilitaire des membres par sexe
router.get(
    '/utils/recuperer/:sexe',
    middlewares.authMiddleware,
    middlewares.validate(validators.memberSexeParamsSchema, 'params'),
    middlewares.asyncHandler(controllers.getMembersBySex)
);

module.exports = router;
