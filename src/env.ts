import dotenv from "dotenv";
dotenv.config();

interface Env {
  PORT: number;
  DATABASE_URL: string;
}

const env: Env = {
  PORT: Number(process.env["PORT"]) || 3000,
  DATABASE_URL: process.env["DATABASE_URL"]!,
};

if (!env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

export default env;
