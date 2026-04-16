// 5️⃣ lib/mongodb.ts

// This is the database connection file.

// Purpose:

// Connects to MongoDB using the MongoClient.

// Exports a connectDB() function to reuse across APIs.

//npm install mongodb nodemailer


import { MongoClient } from "mongodb";

//const mongoUrl ="mongodb+srv://puja12patra_db_user:luci1234@cluster0.y6338um.mongodb.net/stripepayment";

//check in my mongodb compass
const mongoUrl = "mongodb://localhost:27017";

const client = new MongoClient(mongoUrl);
const dbName = "stripepayment";

export async function connectDB() {
  await client.connect();
  console.log(" ✅  MongoDB Connected!");
  
  return client.db(dbName);
}
//✅ Summary: Central MongoDB connection.