import type { Request, Response } from "express";
import {
  userLoginValidator,
  usersValidator,
  userUpdateValidator,
} from "../validators/index.ts";
import { User } from "../models/index.ts";
import { comparePassword, generateAccessToken } from "../utils/index.ts";
import { ACCESS_TOKNE_EXPIRES_SECONDS } from "../constants/app.constants.ts";

const isDuplicateKeyError = (err: unknown): boolean =>
  typeof err === "object" &&
  err !== null &&
  "code" in err &&
  (err as { code?: unknown }).code === 11000;

const registerUser = async (req: Request, res: Response) => {
  try {
    const result = usersValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }

    const validatedData = result.data;

    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User with the given email already exists." });
    }

    const newUser = await User.create(validatedData);

    return res.status(201).json({
      message: "User Created Successfully.",
      id: newUser.id,
    });
  } catch (err) {
    // Concurrent registration with the same email hits the unique index
    if (isDuplicateKeyError(err)) {
      return res
        .status(409)
        .json({ message: "User with the given email already exists." });
    }
    console.error("registerUser error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const loginuser = async (req: Request, res: Response) => {
  try {
    const result = userLoginValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }
    const validatedData = result.data;
    const existingUser = await User.findOne({
      email: validatedData.email,
    }).select({
      _id: 1,
      email: 1,
      password: 1,
    });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isValidPassword = await comparePassword(
      validatedData.password,
      existingUser.password,
    );
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = generateAccessToken(existingUser._id, existingUser.email);

    // HTTP only Cookie
    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("access_token", token, {
      httpOnly: true, // Prevents JavaScript (document.cookie) from reading it (XSS protection)
      secure: isProduction, // Sends cookie only over HTTPS in production (allows HTTP on localhost)
      sameSite: isProduction ? "none" : "lax", // CSRF protection; use "none" only if frontend & backend are on different domains
      maxAge: ACCESS_TOKNE_EXPIRES_SECONDS * 1000, // except in milliseconds (match JWT expiry)
    });

    // Generate JWT Token and set it in cookie
    return res.status(200).json({ message: "User loggedIn Successfully." });
  } catch (err) {
    console.error("ERROR : ", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const logoutUser = async (_req: Request, res: Response) => {
  const isProd = process.env.NODE_ENV === "production";

  res.clearCookie("access_token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });

  return res.status(200).json({ message: "Logged out successfully." });
};

// Auth Required Route
const updateExistingUser = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }

    const result = userUpdateValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Merge validated fields onto the Mongoose document so pre-save hooks (e.g., password hashing) still run
    Object.assign(existingUser, result.data);
    await existingUser.save();

    // Exclude password from the response
    const { password: _password, ...userResponse } = existingUser.toObject();

    return res.status(200).json({
      message: "User updated successfully",
      user: userResponse,
    });
  } catch (error) {
    // Handle duplicate email error from MongoDB (E11000)
    if (isDuplicateKeyError(error)) {
      return res.status(409).json({ message: "Email is already in use" });
    }

    console.error("User Update Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getCurrentUser = async (req: Request, res: Response) => {
  try {
    const userInfo = req.user;
    if (!userInfo) {
      return res.status(401).json({ message: "Invalid JWT Token" });
    }
    const user = await User.findById(userInfo.id).select({
      password: 0,
      _id: 0,
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid JWT Token" });
    }
    return res.status(200).json({ data: user });
  } catch (error) {
    console.log("ERROR : ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export {
  registerUser,
  updateExistingUser,
  loginuser,
  logoutUser,
  getCurrentUser,
};
