import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      minLength: [5, "Task title must be at least 5 characters long"],
      maxLength: [50, "Task title cannot exceed 50 characters"],
      trim: true,
    },
    description: {
      type: String,
      maxLength: [2000, "Description cannot exceed 2000 characters"],
      trim: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Task must belong to a user"],
      index: true,
    },
    due_date: {
      type: Date,
      required: [true, "Due date is required"],
    },
    is_completed: {
      type: Boolean,
      default: false,
    },
  },
  {timestamps: true, versionKey: false},
);

// Create the Index on Owner, status, due_date
taskSchema.index({owner: 1, is_completed: 1, due_date: 1});

export const Task = mongoose.models.Task || mongoose.model("Task", taskSchema);
