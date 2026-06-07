import env from "@/env.js";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export async function testConnection(): Promise<void> {
  try {
    await pool.query("SELECT 1");
    console.log("Database connection successful ✅");
  } catch (err) {
    console.error("Database connection failed ❌", err);
    throw err;
  }
}

export async function closePool(): Promise<void> {
  await pool.end();
  console.log("Database pool closed");
}
