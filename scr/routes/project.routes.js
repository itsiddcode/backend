import {Router} from "express";

import {
  addMemberToProject,
  createProject,
  deleteMember,
  getProjects,
  getProjectByID,
  getProjectMember,
  updateProject,
  updateMemberRole,
  deleteProject,
} from "../controllers/project.controller.js";

import {validate} from "../middlewares/validator.middleware.js";

import {
  addMemberToProjectValidator,
  CreateProjectValidator,
} from "../validators/index.js";

import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";
import {
  AvaiableTaskstatusEnum,
  AvaiableUserRoleEnum,
  UserRoleEnum,
} from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

router
  .route("/")
  .get(getProjects)
  .post(CreateProjectValidator(), validate, createProject);

router
  .route("/:projectId")
  .get(validateProjectPermission(AvaiableUserRoleEnum), getProjectByID)
  .put(
    validateProjectPermission([UserRoleEnum.ADMIN]),
    CreateProjectValidator(),
    validate,
    updateProject,
  )
  .delete(validateProjectPermission([UserRoleEnum.ADMIN]), deleteProject);

router
  .route("/:projectId/member")
  .get(getProjectMember)
  .post(
    validateProjectPermission([UserRoleEnum.ADMIN]),
    addMemberToProjectValidator(),
    validate,
    addMemberToProject,
  );

router
  .route("/:projectId/member/:userId")
  .put(validateProjectPermission([UserRoleEnum.ADMIN]), updateMemberRole)
  .delete(validateProjectPermission([UserRoleEnum.MEMBER]), deleteMember);

export default router;
