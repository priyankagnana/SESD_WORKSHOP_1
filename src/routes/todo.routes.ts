import { Router } from "express";
import TodoController from "../controller/todo.controller";
import { Routes } from "../utils/route.interface";

class TodoRoutes implements Routes {
  public path = "/todo";
  public router = Router();
  private controller = new TodoController();

  constructor() {
    this.router.get(`${this.path}`, this.controller.list);
    this.router.post(`${this.path}`, this.controller.create);
    this.router.get(`${this.path}/:id`, this.controller.getOne);
    this.router.put(`${this.path}/:id`, this.controller.update);
    this.router.delete(`${this.path}/:id`, this.controller.delete);
  }
}

export default TodoRoutes;
