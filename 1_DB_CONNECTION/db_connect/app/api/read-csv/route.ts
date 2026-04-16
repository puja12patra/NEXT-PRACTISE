// app/api/read-csv/route.ts

// 📁 5️⃣ Install CSV parser
// npm install csv-parser

import { NextResponse } from "next/server";
import fs from "fs";
import { CsvRow } from "@/lib/types";
import csv from "csv-parser";

export async function GET() {

  const results: CsvRow[] = [];

  return new Promise((resolve) => {

   //process.cwd() → project root (always)

    fs.createReadStream(process.cwd() + "/capitals.csv") // relative path
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", () => {
        resolve(NextResponse.json(results));
      });
  });
}

//*********************************STORED DATA OF CSV IN POSTGRESSQL ******************************/

// import { NextResponse } from "next/server";
// import fs from "fs";
// import csv from "csv-parser";
// import { connectDB } from "@/lib/postgresdbConnect";
// import { CsvRow } from "@/lib/types";

// export async function GET() {
//   const results: CsvRow[] = [];

//   return new Promise((resolve, reject) => {
//     fs.createReadStream(process.cwd() + "/capitals.csv")
//       .pipe(csv())
//       .on("data", (data) => results.push(data))
//       .on("end", async () => {
//         try {
//           const pool = await connectDB();

//           // OPTIONAL: clear table to avoid duplicates
//           //await pool.query("DELETE FROM capitals");

//           for (const row of results) {
//             await pool.query(
//               `INSERT INTO capitals (id, country, capital)
//                VALUES ($1, $2, $3)`,
//               [row.id, row.country, row.capital]
//             );
//           }

//           resolve(
//             NextResponse.json({
//               message: "CSV data stored in PostgreSQL successfully",
//               rowsInserted: results.length,
//             })
//           );
//         } catch (error) {
//           console.error("CSV → DB Error:", error);
//           reject(
//             NextResponse.json(
//               { error: "Failed to store CSV data in DB" },
//               { status: 500 }
//             )
//           );
//         }
//       });
//   });
// }
