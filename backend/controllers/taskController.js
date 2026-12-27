import * as taskService from "../services/taskService.js";

export const createTask = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const { task, description } = req.body;
    const result = await taskService.createTask(task, description);

    res.status(201).json({
      message: "Task created successfully",
      task: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const result = await taskService.getTasks();

    res.status(200).json({
      message: "Tasks retrieved successfully",
      tasks: result.rows,
    });
  } catch (error) {
    console.error("Error retrieving tasks:", error);
    res.status(500).json({ error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { task, description } = req.body;

    const result = await taskService.updateTask(id, task, description);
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
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await taskService.deleteTask(id);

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
};
