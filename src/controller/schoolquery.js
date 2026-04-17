import { pool } from "../config/db.js";

export const addSchoolService = async (school) => {
  const { name, address, latitude, longitude } = school;
  const [result] = await pool.query(
    "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
    [name, address, latitude, longitude],
  );

  return result;
};
export const getSchoolsService = async () => {
  const [rows] = await pool.query("SELECT * FROM schools");
  return rows;
};
