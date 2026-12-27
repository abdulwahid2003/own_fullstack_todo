import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../controllers/taskController.js";
import { verifyJWT } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/tasks", createTask);
router.get("/get/tasks", getTasks);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

export default router;
