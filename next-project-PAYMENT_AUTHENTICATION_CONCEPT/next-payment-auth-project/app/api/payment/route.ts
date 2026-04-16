import { NextResponse } from "next/server";
import Stripe from "stripe";
import { CartItem } from "../../../lib/types" // go up 3 levels from api/payment

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY as string); // no apiVersion needed


export async function POST(req: Request) {
  try {
    const { cartItems } = (await req.json()) as { cartItems: CartItem[] };
    

    //Instead of any, using Stripe.Checkout.SessionCreateParams.LineItem[]:
    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
      cartItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            images: [item.image],
          },
          unit_amount: item.unitPrice * 100,
        },
        quantity: item.quantity,
      }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      //success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/success`,
      //✅ STEP 3 — Modify Your Stripe Checkout to Pass session_id
      success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    // safer type for error
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}



