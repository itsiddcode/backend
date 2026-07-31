import mongoose, {Schema} from "mongoose";
const ProjectNodeSchema = new Schema(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {timestamps: true},
);

export const ProjectNode = mongoose.model("ProjectNode", ProjectNodeSchema);
