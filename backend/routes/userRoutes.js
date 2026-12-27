import { Router } from "express";
import { createUsersTable, signUp } from "../controllers/userController.js";

const router = Router();

router.get("/", createUsersTable);
router.post("/signUp", signUp);

export default router;
