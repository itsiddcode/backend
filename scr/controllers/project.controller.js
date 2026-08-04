import {User} from "../models/user-model.js";
import {Project} from "../models/project.models.js";
import {ProjectMember} from "../models/projectmember.models.js";
import {ApiError} from "../utils/api-error.js";
import {ApiResponse} from "../utils/api-response.js";
import {asyncHandler} from "../utils/async-handler.js";
import mongoose from "mongoose";
import {AvaiableUserRoleEnum, UserRoleEnum} from "../utils/constants.js";

const getProjects = asyncHandler(async (req, res) => {
  const projects = await ProjectMember.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(req.user._id),
      },
    },
    {
      $lookup: {
        from: "projects",
        localField: "projects",
        foreignField: "_id",
        as: "projects",
        pipeline: [
          {
            $lookup: {
              from: "projectmembers",
              localField: "_id",
              foreignField: "projects",
              as: "projectmemebers",
            },
          },
          {
            $addFields: {
              mebers: {
                size: "$projectmembers",
              },
            },
          },
        ],
      },
    },
    {
      $unwind: "$project",
    },
    {
      $project: {
        project: {
          _id: 1,
          name: 1,
          description: 1,
          members: 1,
          createdAt: 1,
          createdBy: 1,
        },
        role: 1,
        _id: 0,
      },
    },
  ]);
  return res
    .status(200)
    .json(new ApiResponse(200, projects, "Projects fetched Successfullly"));
});

const getProjectByID = asyncHandler(async (req, res) => {
  const {projectId} = req.params;
  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(400, "Project not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, project, "Project fectches successfully"));
});

const createProject = asyncHandler(async (req, res) => {
  const {name, description} = req.body;

  const project = await Project.create({
    name,
    description,
    createdBy: new mongoose.Types.ObjectId(req.user._id),
  });

  await ProjectMember.create({
    user: new mongoose.Types.ObjectId(req.user._id),
    project: new mongoose.Types.ObjectId(project._id),
    role: UserRoleEnum.ADMIN,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, project, "Project done successfully"));
});

const deleteProject = asyncHandler(async (req, res) => {
  const {projectId} = req.params;

  const project = await Project.findByIdAndDelete(projectId);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, project, "Project Deleted successfully"));
});

const updateProject = asyncHandler(async (req, res) => {
  const {name, description} = req.body;
  const {projectId} = req.params;

  const project = await Project.findByIdAndUpdate(
    projectId,
    {
      name,
      description,
    },
    {new: true},
  );

  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, project, "Project updated successfully"));
});

const addMemberToProject = asyncHandler(async (req, res) => {
  const {email, role} = req.body;
  const {projectId} = req.params;
  const user = await User.findOne({email});

  if (!user) {
    throw new ApiError(400, "User does not exit");
  }

  await ProjectMember.findByIdAndUpdate(
    {
      user: new mongoose.Types.ObjectId(user),
      project: new mongoose.Types.ObjectId(projectId),
    },
    {
      user: new mongoose.Types.ObjectId(user),
      project: new mongoose.Types.ObjectId(projectId),
      role: role,
    },
    {
      new: true,
      upsert: true,
    },
  );
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "ProjectMember fecthed successfully"));
});

const getProjectMember = asyncHandler(async (req, res) => {
  const {projectId} = req.params;
  const project = await Project.findById(req.params);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  const projectmember = await ProjectMember.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(user),
      },
    },
    {
      $lookup: {
        from: "user",
        localField: "users",
        foreignField: "_id",
        as: "user",
        pipeline: [
          {
            $project: {
              project: {
                id: 1,
                username: 1,
                fullname: 1,
                avatar: 1,
              },
            },
          },
        ],
      },
    },
    {
      $addFields: {
        user: {
          $arrayElemAt: ["$user", 0],
        },
      },
    },
    {
      $project: {
        project: 1,
        role: 1,
        user: 1,
        createdAt: 1,
        updateAt: 1,
        _id: 0,
      },
    },
  ]);

  return res
    .status(200)
    .json(new ApiResponse(200, projectmember, "Project fetched successfullys"));
});

const updateMemberRole = asyncHandler(async (req, res) => {
  const {userId, projectId} = req.params;
  const {newRole} = req.body;

  if (!AvaiableUserRoleEnum.includes(newRole)) {
    throw new ApiError(400, "Project not found");
  }

  let projectmember = await ProjectMember.findOne({
    project: new mongoose.Types.ObjectId(projectId),
    user: new mongoose.Types.ObjectId(userId),
  });

  if (!projectmember) {
    throw new ApiError(400, "Project not found");
  }

  projectmember = await ProjectMember.findByIdAndUpdate(
    projectmember._id,
    {
      role: newRole,
    },
    {new: true},
  );

  if (!projectmember) {
    throw new ApiError(400, "Project not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        projectmember,
        "Project member roles updated successfully",
      ),
    );
});

const deleteMember = asyncHandler(async (req, res) => {
  const {userId, projectId} = req.params;

  let projectmember = await ProjectMember.findOne({
    project: new mongoose.Types.ObjectId(projectId),
    user: new mongoose.Types.ObjectId(userId),
  });

  if (!projectmember) {
    throw new ApiError(400, "Project not found");
  }

  projectmember = await ProjectMember.findByIdAndUpdate(projectmember._id);

  if (!projectmember) {
    throw new ApiError(400, "Project not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        projectmember,
        "Project member roles deleted successfully",
      ),
    );
});

export {
  addMemberToProject,
  createProject,
  deleteMember,
  getProjects,
  getProjectByID,
  getProjectMember,
  updateProject,
  updateMemberRole,
  deleteProject,
};
