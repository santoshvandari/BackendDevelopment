import {Router} from "express";
import {registerUser} from "../controllers/index.js";

const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.get("/", (req, res) => {
  res.send("Hello");
});

export {userRouter};
