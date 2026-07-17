import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      throw new ApiError(
        401,
        "Authentication required"
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.userId);

    if (!user) {
      throw new ApiError(
        401,
        "User account not found"
      );
    }

    if (!user.isActive) {
      throw new ApiError(
        403,
        "User account is inactive"
      );
    }

    req.user = user;

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return next(
        new ApiError(401, "Invalid session")
      );
    }

    if (error.name === "TokenExpiredError") {
      return next(
        new ApiError(
          401,
          "Session expired. Please login again"
        )
      );
    }

    next(error);
  }
};