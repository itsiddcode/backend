import {ApiResponse} from "../utils/api-response.js";
import {asyncHandler} from "../utils/async-handler.js";

/**

const healthCheck = async (req, res, next) => {
  try {
    const healthcheck = await getUserFromDB();
    res.status(200).json(new ApiResponse(200, {message: "Server is running"}));
  } catch (error) {
    next(err);
  }
};
*/

const healthCheck = asyncHandler(async (req, res, next) => {
  res.status(200).json(new ApiResponse({message: "Server is running"}));
});

export {healthCheck};
