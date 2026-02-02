import { Document } from "mongoose";

export interface Task {
  title: string;
  status: boolean;
  priority: "low" | "medium" | "high";
  category: string;
}

export interface TaskDoc extends Task, Document {}
