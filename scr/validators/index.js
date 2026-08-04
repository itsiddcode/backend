import {body} from "express-validator";
import {
  AvaiableTaskstatusEnum,
  AvaiableUserRoleEnum,
} from "../utils/constants.js";

const userRegisterValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),

    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLength({min: 3})
      .withMessage("Username must be at least 3 characters"),

    body("password")
      .trim()
      .notEmpty()
      .withMessage("Password is required")
      .isLength({min: 6})
      .withMessage("Password must be at least 6 characters"),

    body("fullName").optional().trim(),
  ];
};

const userLoginValidator = () => {
  return [
    body("email").optional().isEmail().withMessage("Email is invalid"),

    body("username").optional().trim(),

    body("password").notEmpty().withMessage("Password is required"),
  ];
};

const userchangeCurrentPasswordValidator = () => {
  return [
    body("old password").notEmpty().withMessage("old password is required"),
    body("new password").notEmpty().withMessage("New password is required"),
  ];
};

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is Invalid"),
  ];
};

const userResetForgotPasswordValidator = () => {
  return [body("Password").notEmpty().withMessage("Password is required")];
};

const CreateProjectValidator = () => {
  return [
    body("name").notEmpty().withMessage("Name is required"),
    body("description").optional(),
  ];
};

const addMemberToProjectValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),
    body("role")
      .notEmpty()
      .withMessage("role is required")
      .isIn(AvaiableUserRoleEnum)
      .withMessage("role is invalid"),
  ];
};

export {
  userRegisterValidator,
  userLoginValidator,
  userchangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
  CreateProjectValidator,
  addMemberToProjectValidator,
};
