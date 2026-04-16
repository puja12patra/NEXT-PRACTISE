// 3️⃣ orders/orderroute/route.ts

// This is the API route that provides all orders.

// Purpose:

// Returns all orders in the database.

// Used to display the Order History page.


//1️⃣ API to fetch all orders from MongoDB

import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import { Order } from "../../../lib/types";

export async function GET() {
  try {
    const db = await connectDB();
    const orders = await db.collection<Order>("orders").find().toArray();
    return NextResponse.json(orders);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


//✅ Summary: API to fetch all orders.