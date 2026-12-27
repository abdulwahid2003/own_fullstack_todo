import { pool } from "../config/dbConfig.js";

export const createTask = (task, description) => {
  return pool.query(
    "INSERT INTO tasks (task, description) VALUES ($1, $2) RETURNING *",
    [task, description],
  );
};

export const getTasks = () => {
  return pool.query("SELECT * FROM tasks");
};

export const updateTask = (id, task, description) => {
  return pool.query(
    `UPDATE tasks SET task=$1, description=$2 WHERE _id=$3     RETURNING *`,
    [task, description, id],
  );
};

export const deleteTask = (id) => {
  return pool.query("DELETE FROM tasks WHERE _id=$1 RETURNING *", [id]);
};
