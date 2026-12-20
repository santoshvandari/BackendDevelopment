import type { Request, Response } from "express";
import mongoose from "mongoose";
import { Task } from "../models/index.ts";
import {
  taskValidator,
  taskUpdateValidator,
  taskStatusValidator,
} from "../validators/index.ts";

const createNewTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Inject owner from the authenticated JWT user so clients cannot spoof it
    const result = taskValidator.safeParse({
      ...(req.body ?? {}),
      owner: userId,
    });

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    const task = await Task.create(result.data);

    return res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error("Create Task Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getAllTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { is_completed, search, page = "1", limit = "10" } = req.query;

    const filter: {
      owner: string;
      is_completed?: boolean;
      title?: { $regex: string; $options: string };
    } = { owner: userId };

    if (is_completed === "true" || is_completed === "false") {
      filter.is_completed = is_completed === "true";
    }

    if (typeof search === "string" && search.trim()) {
      // Escape regex metacharacters to prevent regex injection / ReDoS
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: escaped, $options: "i" };
    }

    const pageNum = Math.max(
      1,
      parseInt(typeof page === "string" ? page : "1", 10) || 1,
    );
    const limitNum = Math.min(
      100,
      Math.max(1, parseInt(typeof limit === "string" ? limit : "10", 10) || 10),
    );
    const skip = (pageNum - 1) * limitNum;

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Task.countDocuments(filter),
    ]);

    return res.status(200).json({
      tasks,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
      },
    });
  } catch (error) {
    console.error("Get All Tasks Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getTaskById = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const task = await Task.findOne({ _id: id, owner: userId });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ task });
  } catch (error) {
    console.error("Get Task Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateExistingTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const result = taskUpdateValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, owner: userId },
      { $set: result.data },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    console.error("Update Task Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteExistingTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const deletedTask = await Task.findOneAndDelete({ _id: id, owner: userId });
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
      taskId: deletedTask._id,
    });
  } catch (error) {
    console.error("Delete Task Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateStatusOfTask = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const result = taskStatusValidator.safeParse(req.body ?? {});
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, owner: userId },
      { $set: { is_completed: result.data.is_completed } },
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task status updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    console.error("Update Task Status Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export {
  createNewTask,
  getAllTask,
  getTaskById,
  updateExistingTask,
  deleteExistingTask,
  updateStatusOfTask,
};
