import mysql2 from "mysql2/promise";
import { env } from "./env.js";

// ✅ MUST be "pool" (not poo)
export const pool = mysql2.createPool({
  host: env.DB_HOST,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
});

// ✅ Test DB connection
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection();

    console.log("✅ Database connected successfully");

    connection.release();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};
