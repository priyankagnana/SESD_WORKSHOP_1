import { Router } from "express";
import TodoController from "../controller/todo.controller";

const router = Router();
const controller = new TodoController();

router.post("/tasks", controller.create);
router.get("/tasks", controller.list);
router.get("/tasks/:id", controller.getOne);
router.put("/tasks/:id", controller.update);
router.delete("/tasks/:id", controller.delete);

export default router;
