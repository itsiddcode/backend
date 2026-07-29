import {Router} from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  verifyEmail,
  refreshAccessToken,
  forgotPasswordRequest,
  resetforgotPassword,
  changecurrentpassword,
  resendEmailVerification,
  getCurrentUser,
} from "../controllers/auth.contollers.js";

import {validate} from "../middlewares/validator.middleware.js";

import {
  userRegisterValidator,
  userLoginValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
  userchangeCurrentPasswordValidator,
} from "../validators/index.js";

import {verifyJWT} from "../middlewares/auth.middleware.js";

const router = Router();

// Public Routes
router.post("/register", userRegisterValidator(), validate, registerUser);

router.post("/login", userLoginValidator(), validate, loginUser);

router.get("/verify-email/:verificationToken", verifyEmail);

router.post("/refresh-token", refreshAccessToken);

router.post(
  "/forgot-password",
  userForgotPasswordValidator(),
  validate,
  forgotPasswordRequest,
);

router.post(
  "/reset-password/:resetToken",
  userResetForgotPasswordValidator(),
  validate,
  resetforgotPassword,
);

// Protected Routes
router.post("/logout", verifyJWT, logoutUser);

router.get("/current-user", verifyJWT, getCurrentUser);

router.post(
  "/change-password",
  verifyJWT,
  userchangeCurrentPasswordValidator(),
  validate,
  changecurrentpassword,
);

router.post("/resend-email-verification", verifyJWT, resendEmailVerification);

export default router;
