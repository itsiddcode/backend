import mongoose, {Schema} from "mongoose";
import {AvaiableUserRoleEnum, UserRoleEnum} from "../utils/constants.js";

const ProjectMemberSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    project: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: {
      type: String,
      enum: AvaiableUserRoleEnum,
      default: UserRoleEnum.MEMBER,
    },
  },
  {timestamps: true},
);

export const ProjectMember = mongoose.model(
  "ProjectMemeber",
  ProjectMemberSchema,
);
