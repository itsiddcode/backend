import {User} from "../models/user-model.js";
import {Project} from "../models/project.models.js";
import {ProjectMember} from "../models/projectmember.models.js";
import {ApiError} from "../utils/api-error.js";
import {ApiResponse} from "../utils/api-response.js";
import {asyncHandler} from "../utils/async-handler.js";

const getProjects = asyncHandler(async (req, res) => {});

const getProjectByID = asyncHandler(async (req, res) => {});

const createProject = asyncHandler(async (req, res) => {});

const deleteProject = asyncHandler(async (req, res) => {});

const updateProject = asyncHandler(async (req, res) => {});

const addMemberToProject = asyncHandler(async (req, res) => {});

const getProjectMember = asyncHandler(async (req, res) => {});

const updateMemberRole = asyncHandler(async (req, res) => {});

const deleteMember = asyncHandler(async (req, res) => {});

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
