// import { NextResponse } from "next/server";
// import Stripe from "stripe";
// import { Order, OrderItem } from "../../../lib/types";

// // ✅ Email sender
// //npm i nodemailer → This installs the actual library you need to send emails. ✅ This is required for your project to work.



import { NextResponse } from "next/server";
import Stripe from "stripe";
import { connectDB } from "../../../lib/mongodb";
import { Order, OrderItem } from "../../../lib/types";
//sending an order confirmation email to your customer after a successful payment.
import { sendReceipt } from "../../../lib/sendEmail"; // optional

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY as string);

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const session_id = url.searchParams.get("session_id");

    if (!session_id) {
      return NextResponse.json({ error: "session_id is required" }, { status: 400 });
    }

    //----------- 1️⃣ Retrieve session from Stripe-----------//
    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"], // get items
    });

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    // 2️⃣ Map Stripe line items to your OrderItem type
    const items: OrderItem[] = session.line_items?.data.map((item) => ({
      name: item.description || "No name",
      quantity: item.quantity || 1,
      price: item.amount_total ? item.amount_total / 100 : 0, // convert cents to dollars
    })) || [];

    // 3️⃣ Create order object
    const order: Order = {
      sessionId: session.id,
      email: session.customer_email || "no-email@example.com",
      amountTotal: session.amount_total || 0,
      items,
      createdAt: new Date(),
    };

    // 4️⃣ Save order into MongoDB
    const db = await connectDB();
    await db.collection("orders").insertOne(order);

    // 5️⃣ Optionally send email receipt[sending an order confirmation email to your customer after a successful payment.]
    await sendReceipt(order);

    // 6️⃣ Send minimal details to frontend (success page)
    const paymentDetails = {
      id: order.sessionId,
      customer_email: order.email,
      amount_total: order.amountTotal,
      items: items.map((i) => ({
        description: i.name,
        quantity: i.quantity,
        amount_total: i.price * 100, // return in cents for frontend
      })),
    };

    return NextResponse.json(paymentDetails);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
