module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/postgresdbConnect.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "connectDB",
    ()=>connectDB,
    "getDBStatus",
    ()=>getDBStatus
]);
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
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)"); //npm install -D @types/pg
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const DATABASE_URL = process.env.PGDATABASE_URL;
if (!DATABASE_URL) {
    throw new Error("❌ DATABASE_URL is not defined in environment variables");
}
let isConnected = false;
const pool = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
    connectionString: DATABASE_URL
});
async function connectDB() {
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
function getDBStatus() {
    return isConnected;
} //3️⃣ Use it in API Routes / Server Actions
 //📁 app/api/users/route.ts
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/api/store-csv-data-in-db/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
//***************IN MONGODB*************** */
// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/dbConnect";
// import { CsvRow } from "@/lib/types";
// export async function POST(req: Request) {
//   try {
//     const rows: CsvRow[] = await req.json();
//     const db = await connectDB();
//     const collection = db.collection("capitals");
//     // OPTIONAL: clear old data to avoid duplicates
//     // await collection.deleteMany({});
//     // Insert multiple documents at once (Mongo-style)
//     await collection.insertMany(
//       rows.map((row) => ({
//         id: Number(row.id),
//         country: row.country,
//         capital: row.capital,
//       }))
//     );
//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Mongo Insert Error:", error);
//     return NextResponse.json(
//       { success: false },
//       { status: 500 }
//     );
//   }
// }
//******************** IN PGADMIN******************* */
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$postgresdbConnect$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/postgresdbConnect.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$postgresdbConnect$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$postgresdbConnect$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function POST(req) {
    try {
        const body = await req.json();
        console.log("🔍 Incoming body:", body);
        console.log("🔍 Is Array:", Array.isArray(body));
        if (!Array.isArray(body)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Expected array of CSV rows"
            }, {
                status: 400
            });
        }
        const rows = await req.json();
        const pool = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$postgresdbConnect$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
        for (const row of rows){
            await pool.query(`INSERT INTO capitals (id, country, capital)
         VALUES ($1, $2, $3)`, [
                row.id,
                row.country,
                row.capital
            ]);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true
        });
    } catch (error) {
        console.error(error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7259294c._.js.map