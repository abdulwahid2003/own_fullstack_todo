import jwt from "jsonwebtoken";
import { pool } from "../config/dbConfig.js";

export const createUsersTable = () => {
  return pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100)
      )
    `);
};

export const signUp = async (name, email) => {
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

  return { user, token };
};
