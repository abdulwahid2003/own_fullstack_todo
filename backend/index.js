import express from "express";
import cors from "cors";
import { pool } from "./config/dbConfig.js";
import jwt from "jsonwebtoken";
const app = express();

app.use(cors());
// app.use(express.json());

// Middleware
const middleware = (req, res, next) => {
  console.log("Middleware executed");
  next();
};

const verifyJWT = (req, res, next) => {
 const token = req.headers.authorization;// Assuming the token is sent in the Authorization header as "Bearer <token>"
  console.log("Token received:", token);
  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }
  
  jwt.verify(token, "secretKey", (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.userId = decoded.id;
    next();
  });
};
app.use(express.json());
app.use(middleware);
// app.use(verifyJWT); // Apply JWT verification middleware to all routes
// 1. Create users table
app.get("/", async (req, res) => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100)
      )
    `);

    res.status(200).json({
      message: "Table created successfully",
    });
  } catch (error) {
    console.error("Error creating table:", error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Insert task
app.post("/tasks", async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const { task, description } = req.body;
    const result = await pool.query(
      "INSERT INTO tasks (task, description) VALUES ($1, $2) RETURNING *",
      [task, description],
    );

    res.status(201).json({
      message: "Task created successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: error.message });
  }
});

// 3. Get all tasks
app.get("/get/tasks",[verifyJWT], async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks");

    res.status(200).json({
      message: "Tasks retrieved successfully",
      tasks: result.rows,
    });
  } catch (error) {
    console.error("Error retrieving tasks:", error);
    res.status(500).json({ error: error.message });
  }
});

app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { task, description } = req.body;

    const result = await pool.query(
      `UPDATE tasks SET task=$1, description=$2 WHERE _id=$3     RETURNING *`,
      [task, description, id],
    );
    console.log("Update result:", result);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ error: error.message });
  }
});
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM tasks WHERE _id=$1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/signUp", async (req, res) => {
  try {
    const { name, email } = req.body;

    // Insert user into database
    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email],
    );

    const user = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      "secretKey",
      { expiresIn: "3h" },
    );

    res.status(201).json({
      message: "Signup successful",
      token,
      userData: user,
    });
  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});
app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
 