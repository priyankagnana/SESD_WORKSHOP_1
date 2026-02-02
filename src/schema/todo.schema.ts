import { Schema, model } from "mongoose";
import { TaskDoc } from "../utils/todo.interface";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    status: { type: Boolean, default: false },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    category: { type: String, required: true },
  },
  { timestamps: true },
);

export default model<TaskDoc>("Task", taskSchema);
