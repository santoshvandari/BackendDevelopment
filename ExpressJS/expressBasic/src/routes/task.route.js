import {Router} from "express";
import {
  createNewTask,
  getTaskById,
  updateExistingTask,
  updateStatusOfTask,
} from "../controllers/index.js";

const taskRouter = Router();

// Auth Required for Every Route
taskRouter.post("/", createNewTask);
taskRouter
  .route("/:id")
  .get(getTaskById)
  .patch(updateExistingTask)
  .delete(updateExistingTask);
taskRouter.get("/:id/status", updateStatusOfTask);

export {taskRouter};
