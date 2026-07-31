import mongoose, {Schema} from "mongoose";
import {AvaiableTaskstatusEnum, TaskstatusEnum} from "../utils/constants";

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    project: {
      type: String,
      required: true,
      trim: true,
    },
    assignedto: {
      type: String,
      required: true,
      trim: true,
    },
    assignedBy: {
      type: String,
      enum: AvaiableTaskstatusEnum,
      default: TaskstatusEnum,
    },
    attachment: {
      type: [
        {
          url: String,
          mimetype: String,
          size: Number,
        },
      ],
      default: [],
    },
  },
  {timestamps: true},
);

export const Tasks = mongoose.model("Task", taskSchema);
