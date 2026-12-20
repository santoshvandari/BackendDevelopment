import { Router } from "express";
import {
  registerUser,
  loginuser,
  updateExistingUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/index.ts";
import { verifyJWT } from "../middlewares/index.ts";

const userRouter = Router();

// Public Route (No Auth)
userRouter.post("/register", registerUser);
userRouter.post("/login", loginuser);
userRouter.route("/logout").all(logoutUser);

// Require Authenticated User
userRouter.put("/", verifyJWT, updateExistingUser);
userRouter.get("/", verifyJWT, getCurrentUser);

export { userRouter };
