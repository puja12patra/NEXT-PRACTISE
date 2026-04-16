// export default function Home() {
//   return (
//     <h1>MongoDB Connection</h1>
//   );
// }

//"use as client";=> SHOW IN UI/BROWSER
// "use client";

// import { useEffect, useState } from "react";
// import { CsvRow } from "@/lib/types";

// export default function Home() {
//   const [status, setStatus] = useState("Checking...");

//   const [csvData, setCsvData] = useState<CsvRow[]>([]);

//   useEffect(() => {
//     //FETCH DB STATUS CONNECTED OR NOT
//     fetch("/api/db-status")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.connected) {
//           setStatus("✅ MongoDB Connected");
//         } else {
//           setStatus("❌ MongoDB Not Connected");
//         }
//       })
//       .catch(() => setStatus("❌ Error connecting DB"));

//     //FETCH CSV DATA
//     fetch("/api/read-csv")
//       .then((res) => res.json())
//       .then((data) => {
//         setCsvData(data);

//         // 🔥 STORE CSV DATA IN MONGODB
//         fetch("/api/store-csv-data-in-db", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(data),
//         });
//       });
//   }, []);

//   return (
//     <main style={{ padding: "40px", fontSize: "20px" }}>
//       <h1>Database Status</h1>
//       <p>{status}</p>

//       <h1>******************CSV Data********************</h1>
//       <table border={1}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>country</th>
//             <th>capital</th>
//           </tr>
//         </thead>
//         <tbody>
//           {csvData.map((row, index) => (
//             <tr key={index}>
//               <td>{row.id ?? index + 1}</td>
//               <td>{row.country}</td>
//               <td>{row.capital}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </main>
//   );
// }



// read CSV from /public/data.csv

// parse it

// send JSON to UI

//*********************IN POSTGRES SQL**************** */
"use client";

import { useEffect, useState } from "react";
import { CsvRow } from "@/lib/types";

export default function Home() {
  const [status, setStatus] = useState("Checking...");

  const [csvData, setCsvData] = useState<CsvRow[]>([]);

  useEffect(() => {
    //FETCH DB STATUS CONNECTED OR NOT
    fetch("/api/db-status")
      .then((res) => res.json())
      .then((data) => {
        if (data.connected) {
          setStatus("✅ POSTGRES Connected");
        } else {
          setStatus("❌ POSTGRES Not Connected");
        }
      })
      .catch(() => setStatus("❌ Error connecting DB"));

    //READ AND FETCH CSV DATA
    fetch("/api/read-csv")
      .then((res) => res.json())
      .then((data) =>
      {
        setCsvData(data);

        // 🔥 STORE CSV DATA IN POSTGRES
        fetch("/api/store-csv-data-in-db", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      });
  }, []);

  return (
    <main style={{ padding: "40px", fontSize: "20px" }}>
      <h1>Database Status</h1>
      <p>{status}</p>

      <h1>******************CSV Data********************</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>ID</th>
            <th>country</th>
            <th>capital</th>
          </tr>
        </thead>
        <tbody>
          {csvData.map((row, index) => (
            <tr key={index}>
              <td>{row.id ?? index + 1}</td>
              <td>{row.country}</td>
              <td>{row.capital}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
