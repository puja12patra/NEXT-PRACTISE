//npm install pg


//connection -> ✅ Environment Variable

//.env.local

//PGDATABASE_URL=postgresql://postgres:puja@localhost:5432/pgconnectiontest

// PGADMIN: 
// CREATE TABLE countries (
//   id SERIAL PRIMARY KEY,
//   country TEXT,
//   capital TEXT
// );


// user: "postgres",
//   host: "localhost",
//   database: "pgconnectiontest",
//   password: "puja",
//   port: 5432,


//2️⃣ Create a DB utility (recommended)

//📁 lib/postgresdbConnect.ts
//npm install pg
import { Pool } from "pg"; //npm install -D @types/pg


const DATABASE_URL = process.env.PGDATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not defined in environment variables");
}


let isConnected = false;

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export async function connectDB() {
  try {
    // test connection
    await pool.query("SELECT 1");
    isConnected = true;
    console.log("✅ PostgreSQL Connected!");
    return pool;
  } catch (error) {
    isConnected = false;
    console.error("❌ PostgreSQL connection failed", error);
    throw error;
  }
}

// ROUTE -> FOR SHOWING IN BROWSER
export function getDBStatus() {
  return isConnected;
}


//3️⃣ Use it in API Routes / Server Actions

//📁 app/api/users/route.ts

