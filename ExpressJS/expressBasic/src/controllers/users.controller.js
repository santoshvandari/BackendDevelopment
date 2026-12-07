import {usersValidator} from "../validators/index.js";
import {User} from "../models/index.js";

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

const updateExistingUser = async (req, res) => {};
const loginuser = async (req, res) => {};
const logoutUser = async (req, res) => {};

export {registerUser, updateExistingUser, loginuser, logoutUser};
