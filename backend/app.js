import express from "express";
import cors from "cors";
import { middleware } from "./middlewares/loggerMiddleware.js";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(middleware);
// app.use(verifyJWT); // Apply JWT verification middleware to all routes

app.use(userRoutes);
app.use(taskRoutes);

export default app;
