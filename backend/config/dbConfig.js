import{ Pool} from "pg";
export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "admin",
  password: process.env.DB_PASSWORD,
  port: 5432,
});
