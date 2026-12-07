import {Router} from "express";

const taskRouter = Router();

taskRouter.route("/:id").get().put().delete();
taskRouter.get("/:id/status", (req, res) => {});

export {taskRouter};
