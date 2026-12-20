import { Router } from "express";
import {
  createNewTask,
  deleteExistingTask,
  getAllTask,
  getTaskById,
  updateExistingTask,
  updateStatusOfTask,
} from "../controllers/index.ts";
import { verifyJWT } from "../middlewares/index.ts";

const taskRouter = Router();

taskRouter.use(verifyJWT);

taskRouter.route("/").post(createNewTask).get(getAllTask);

taskRouter
  .route("/:id")
  .get(getTaskById)
  .patch(updateExistingTask)
  .delete(deleteExistingTask);

taskRouter.patch("/:id/status", updateStatusOfTask);

export { taskRouter };
