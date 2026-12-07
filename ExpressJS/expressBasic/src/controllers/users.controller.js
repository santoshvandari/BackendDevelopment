import {userLoginValidator, usersValidator} from "../validators/index.js";
import {User} from "../models/index.js";
import {comparePassword, generateAccessToken} from "../utils/index.js";
import {ACCESS_TOKNE_EXPIRES_SECONDS} from "../constants/app.constants.js";

const registerUser = async (req, res) => {
  try {
    const result = usersValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }

    const validatedData = result.data;

    const existingUser = await User.findOne({email: validatedData.email});
    if (existingUser) {
      return res
        .status(409)
        .json({message: "User with the given email already exists."});
    }

    const newUser = await User.create(validatedData);

    return res.status(201).json({
      message: "User Created Successfully.",
      id: newUser.id,
    });
  } catch (err) {
    console.error("registerUser error:", err);
    return res.status(500).json({message: "Internal Server Error"});
  }
};

const loginuser = async (req, res) => {
  try {
    console.log(req.body);
    const result = userLoginValidator.safeParse(req.body ?? {});
    if (!result.success) {
      console.log(result);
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
      return res.status(404).json({message: "User doesn't exists"});
    }
    const isValidPassword = await comparePassword(
      validatedData.password,
      existingUser.password,
    );
    if (!isValidPassword) {
      return res.status(401).json("Invalid Given Credentials");
    }
    const token = generateAccessToken(existingUser._id, existingUser.email);

    // HTTP only Cookie
    const isProduction = process.env.NODE_ENV == "production";
    res.cookie("access_token", token, {
      httpOnly: true, // Prevents JavaScript (document.cookie) from reading it (XSS protection)
      secure: isProduction, // Sends cookie only over HTTPS in production (allows HTTP on localhost)
      sameSite: isProduction ? "none" : "lax", // CSRF protection; use "none" only if frontend & backend are on different domains
      maxAge: ACCESS_TOKNE_EXPIRES_SECONDS * 1000, // except in milliseconds (match JWT expiry)
    });

    // Generate JWT TOken and set it in cookiee
    res.status(200).json({message: "User loggedIn Successfully."});
  } catch (err) {
    console.error("ERROR : ", err);
    res.status(500).json({message: "Internal Server Error"});
  }
};

const logoutUser = async (req, res) => {
  const isProd = process.env.NODE_ENV === "production";

  res.clearCookie("access_token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });

  return res.status(200).json({message: "Logged out successfully."});
};

// Auth Required Route
const updateExistingUser = async (req, res) => {};
const getCurrentUser = async (req, res) => {};

export {
  registerUser,
  updateExistingUser,
  loginuser,
  logoutUser,
  getCurrentUser,
};
