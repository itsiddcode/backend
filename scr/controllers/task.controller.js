import {User} from "../models/user-model.js";
import {Task} from "../models/task.models.js";
import {subTask} from "../models/subtask.models.js";
import {Project} from "../models/project.models.js";
import {ProjectMember} from "../models/projectmember.models.js";
import {ApiError} from "../utils/api-error.js";
import {ApiResponse} from "../utils/api-response.js";
import {asyncHandler} from "../utils/async-handler.js";
import mongoose from "mongoose";
import {AvaiableUserRoleEnum, UserRoleEnum} from "../utils/constants.js";
import {populate} from "dotenv";
import {pipeline} from "nodemailer/lib/xoauth2/index.js";

const getTasks = asyncHandler(async (req, res) => {
  const {projectId} = req.params;
  const tasks = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  populate("assignedTo", "avatar username fullName ");

  return res
    .status(200)
    .json(new ApiResponse(200, tasks, "Task fetched successfully"));
});

const getTaskbyId = asyncHandler(async (req, res) => {
  const {taskId} = req.params;
  const task = await Task.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(taskId),
      },
    },
    {
      $lookup: {
        for: "users",
        localField: "assignedTo",
        foreignField: "_id",
        as: "assignedTo",
        pipeline: [
          {
            _id: 1,
            username: 1,
            fullName: 1,
            avatar: 1,
          },
        ],
      },
    },
    {
      $lookup: {
        for: "subtasks",
        localField: "_id",
        foreignField: "tasks",
        as: "subtasks",
        pipeline: [
          {
            $lookup: {
              for: "users",
              localField: "createdBy",
              foreignField: "_id",
              as: "createdBy",
              pipeline: [
                {
                  project: {
                    _id: 1,
                    username: 1,
                    fullName: 1,
                    avatar: 1,
                  },
                },
                {
                  addFields: {
                    createdBy: {
                      $arrayAtElem: ["$createdBy", 0],
                    },
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      $addFields: {
        assignedTo: {
          arratAtElem: ["$assignedTo", 0],
        },
      },
    },
  ]);
  if (!task || task.length === 0) {
    throw new ApiError(404, "Task not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, task[0], "Task fetched successfully"));
});

const CreateTask = asyncHandler(async (req, res) => {
  const {title, description, assignedTo, status} = req.body;
  const {projectId} = req.params;
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const files = req.files || [];
  const attachments = files.map((file) => {
    return {
      url: `${process.env.SERVER_URL}/images/${file.originalname}`,
      mimeType: file.mimeType,
      size: file.size,
    };
  });

  const Task = await Task.create({
    title,
    description,
    project: new mongoose.Types.ObjectId(projectId),
    assignedTo: assignedTo
      ? new mongoose.Types.ObjectId(assignedTo)
      : undefined,
    status,
    assignedBy: new mongoose.Types.ObjectId(req.user._id),
    attachment,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, Task, "Task create successfully"));
});

const updateTask = asyncHandler(async (req, res) => {
  //test
});

const deleteTask = asyncHandler(async (req, res) => {
  //test
});

const createSubTask = asyncHandler((req, res) => {
  //test
});

const updateSubTask = asyncHandler((req, res) => {
  //test
});

const deleteSubTask = asyncHandler((req, res) => {
  //test
});

export {
  getTasks,
  getTaskbyId,
  CreateTask,
  updateTask,
  deleteTask,
  createSubTask,
  updateSubTask,
  deleteSubTask,
};
