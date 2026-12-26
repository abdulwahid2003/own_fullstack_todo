import React from "react";

function AddTask() {
  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const task = formData.get("task") as string;
    const description = formData.get("description") as string;

    try {
      const response = await fetch("http://localhost:4000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task, description }),
      });

      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div>
      AddTask
      <form onSubmit={addTask}>
        <input type="text" name="task" placeholder="Task" required />
        <input
          type="text"
          name="description"
          placeholder="Description"
          required
        />
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default AddTask;
