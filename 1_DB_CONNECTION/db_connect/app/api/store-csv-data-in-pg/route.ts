


//******************** IN PGADMIN******************* */
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/postgresdbConnect";
import { CsvRow } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("🔍 Incoming body:", body);
    console.log("🔍 Is Array:", Array.isArray(body));

    if (!Array.isArray(body)) {
      return NextResponse.json(
        { error: "Expected array of CSV rows" },
        { status: 400 }
      );
    }

    const rows: CsvRow[] = await req.json();
    const pool = await connectDB();

    for (const row of rows) {
      await pool.query(
        `INSERT INTO capitals (id, country, capital)
         VALUES ($1, $2, $3)`,
        //[row.id, row.country, row.capital]
        [Number(row.id), row.country, row.capital]
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
