import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);
  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:4000/get/tasks")
        .then((res) => res.json())
        .then((data) => setTasks(data.tasks));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateTask = async (_id, updatedTask) => {
    try {
      console.log(
        "Updating task with ID:",
        _id,
        updatedTask,
        `http://localhost:4000/tasks/${_id}`,
      );
      const response = await fetch(`http://localhost:4000/tasks/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const data = await response.json();
      console.log("Task updated:", data.task);
      fetchData(); // Refresh the task list after updating
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (_id) => {
    try {
      console.log(
        "Deleting task with ID:",
        _id,
        `http://localhost:4000/tasks/${_id}`,
      );
      const response = await fetch(`http://localhost:4000/tasks/${_id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      const data = await response.json();
      console.log("Task deleted:", data.task);
      fetchData(); // Refresh the task list after deleting
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  console.log(tasks);
  return (
    <div>
      <Navbar />
      <h1>Todo App</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td>{task._id}</td>
              <td>{task.task}</td>
              <td>{task.description}</td>
              <td>
                <button
                  onClick={() => {
                    setShowEditForm(true);
                    setEditTaskId(task._id);
                  }}
                >
                  Edit
                </button>
              </td>
              <td>
                <button onClick={() => deleteTask(task._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showEditForm && (
        <div>
          <h2>Edit Task</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const updatedTask = {
                task: e.target.task.value,
                description: e.target.description.value,
              };
              updateTask(editTaskId, updatedTask);
            }}
          >
            <input type="hidden" name="id" />
            <input type="text" name="task" placeholder="Task" required />
            <input
              type="text"
              name="description"
              placeholder="Description"
              required
            />
            <button type="submit">Update Task</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
