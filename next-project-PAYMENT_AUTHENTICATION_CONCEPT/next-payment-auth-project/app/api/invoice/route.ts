//✅ 8) API for SINGLE INVOICE
// 2️⃣ invoice/route.ts

// This is the API route that provides data for the invoice page.

// Purpose:

// Receives a GET request with an order id.

// Queries MongoDB for that specific order.

// Returns the order data as JSON to the front-end.


import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import { Order } from "../../../lib/types";

export async function GET(req: Request) {
  try {
    // Get query param id
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID missing" }, { status: 400 });

    // Connect to MongoDB
    const db = await connectDB();

    // Find order by sessionId
    const order = await db.collection<Order>("orders").findOne({ sessionId: id });

    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // Return order as JSON
    return NextResponse.json(order);
  } catch (error) {
    // Catch unexpected errors
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


//✅ This API fetches a single order by sessionId from MongoDB.
// Handles missing id, order not found, and unexpected errors.

// Returns a clean JSON object for the client.