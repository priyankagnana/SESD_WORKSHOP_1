import { Request, Response } from "express";
import { TodoService } from "../service/todo_service";

export default class TodoController {
  private service = new TodoService();

  create = async (req: Request, res: Response) => {
    try {
      const task = await this.service.createTask(req.body);
      res.status(201).json(task);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  list = async (req: Request, res: Response) => {
    const result = await this.service.getTasks(req.query);
    res.json(result);
  };

  getOne = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const data = await this.service.getTask(id);
    if (!data) return res.status(404).json({ error: "Not found" });
    res.json(data);
  };

  update = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const data = await this.service.updateTask(id, req.body);
    res.json(data);
  };

  delete = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    await this.service.deleteTask(id);
    res.json({ message: "Deleted" });
  };
}
