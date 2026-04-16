//npm install mongodb
////check in my mongodb compass
//const mongoUrl = "mongodb://localhost:27017";
//const uri = process.env.MONGO_URI;

import { MongoClient } from "mongodb";

//connect with mongodb compass
const mongoUrl = process.env.MONGO_URI

//TypeScript Check::process.env.MONGO_URI is typed as string | undefined, but MongoClient requires a string.
if (!mongoUrl) {
  throw new Error("❌ MONGO_URI is not defined in environment variables");
}

const client = new MongoClient(mongoUrl);
const dbName = "dbConnect";

let isConnected = false;

export async function connectDB() 
{
    await client.connect();
    isConnected = true;
    console.log("✅ MongoDB Connected!");
    return client.db(dbName);
}
//ROUTE -> FOR SHOWING IN BROWSER 
export function getDBStatus() {
  return isConnected;
}

//***************************✅ Mongoose-based DB Connection (TypeScript)******************************** */
// 1. npm install mongoose
// 2.📁 db.ts>
// import mongoose from "mongoose";

// // connect with MongoDB Compass
// const mongoUrl = process.env.MONGO_URI;

// // TypeScript safety check
// if (!mongoUrl) {
//   throw new Error("❌ MONGO_URI is not defined in environment variables");
// }

// // Connection status flag
// let isConnected = false;


// export async function connectDB() {
//   await mongoose.connect(mongoUrl, {
//     dbName: "dbConnect",
//   });

//   isConnected = true;
//   console.log("✅ MongoDB Connected!");
// }

// // ROUTE → FOR SHOWING IN BROWSER
// export function getDBStatus() {
//   return isConnected;
// }
