import jwt from "jsonwebtoken";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

const generateToken = (userId) => {
  const expiryMinutes = Number(
    process.env.COOKIE_EXPIRY_MINUTES || 15
  );

  return jwt.sign(
    {
      userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: `${expiryMinutes}m`,
    }
  );
};

const getCookieOptions = () => {
  const expiryMinutes = Number(
    process.env.COOKIE_EXPIRY_MINUTES || 15
  );

  return {
    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite:
      process.env.NODE_ENV === "production"
        ? "none"
        : "lax",

    maxAge: expiryMinutes * 60 * 1000,
  };
};

export const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    const errors = {};

    if (!email?.trim()) {
      errors.email = "Email is required";
    }

    if (!password) {
      errors.password = "Password is required";
    }

    if (!role) {
      errors.role = "Role is required";
    } else if (!["admin", "agent"].includes(role)) {
      errors.role = "Role must be admin or agent";
    }

    if (Object.keys(errors).length > 0) {
      throw new ApiError(
        400,
        "Validation failed",
        errors
      );
    }

    const user = await User.findOne({
  email: email.trim().toLowerCase(),
  role,
}).select("+password");

    if (!user) {
      throw new ApiError(
        401,
        "Invalid email or password"
      );
    }

    if (!user.isActive) {
      throw new ApiError(
        403,
        "Your account is inactive"
      );
    }

    const isPasswordCorrect =
      await user.comparePassword(password);

    if (!isPasswordCorrect) {
      throw new ApiError(
        401,
        "Invalid email or password"
      );
    }

    const token = generateToken(user._id);

    res.cookie(
      "token",
      token,
      getCookieOptions()
    );

    res.status(200).json({
      success: true,

      message: "Login successful",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,

      secure:
        process.env.NODE_ENV === "production",

      sameSite:
        process.env.NODE_ENV === "production"
          ? "none"
          : "lax",
    });

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (
  req,
  res,
  next
) => {
  try {
    res.status(200).json({
      success: true,

      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        isActive: req.user.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};