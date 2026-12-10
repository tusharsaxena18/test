import { Pool } from "pg";

const URI = "postgresql://postgres:postgres@localhost:5432/postgres";

export const pool = new Pool({
  connectionString: URI,
});

// Without this, a single idle connection error will crash the whole process
pool.on("error", (err) => {
  console.error("Unexpected PG pool error:", err);
});

// Optional: quick connectivity check on startup (helps catch URL issues early)
export const testConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("PostgreSQL connected");
  } catch (err) {
    console.error("PostgreSQL connection error:", err);
    process.exit(1);
  }
};