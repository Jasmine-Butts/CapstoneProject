require('dotenv').config({ path: require('node:path').join(__dirname, '.env') });
const { pool } = require("./src/db/pool");
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { createApp } = require('./src/app');
async function start() {
  console.log("[startup] Testing database connection...");

  const result = await pool.query("SELECT current_database(), current_user");

  console.log("[startup] Database connected:", result.rows);

  console.log("[startup] Initializing database schema...");

  const schemaPath = join(__dirname, "sql/schema.sql");

  await pool.query(readFileSync(schemaPath, "utf8"));

  console.log("[startup] Database schema initialized.");

  console.log("[startup] Initializing Express application...");

  const app = createApp(pool);

  const port = process.env.PORT || 3001;

  const server = app.listen(port, () => {
    console.log(`Readscape backend ready on port ${port}.`);
  });

  process.on("SIGTERM", () => {
    server.close(() => pool.end());
  });

}


start().catch(async (error) => {
  console.error("[startup] Startup failed:", error);
  await pool.end();
  process.exitCode = 1;
});