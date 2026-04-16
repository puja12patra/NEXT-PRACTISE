//npm i @stripe/stripe-js  --> Client-side (Browser)
//npm install stripe --> Install server-side stripe package

import axios from "axios";
import { CartItem } from "./types"; // import your type

//export async function checkout(cartItems: Array<Record<string, string | number>>) 
export async function checkout(cartItems: CartItem[])
{
  // Array<Record<string, string | number>>
  //   Means:
  //   cartItems is an array
  //   each item is an object
  //   object keys are strings
  //   values are only string or number


  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payment`,
      {
        cartItems,
        email: "puja12.patra@gmail.com",
      }
    );

    
    // ✅ Use the correct key returned from backend
    window.location.href = response.data.url;

  } catch (error) {
    console.error("Stripe checkout error:", error);
  }
}

//--------------------------------IF WANT DEFINE TYPES[MODIFIED APPROCH]-----------------------//
//Step 1: Define a proper type/interface

//Create a strong type for cart items.--->✅ app/lib/types.ts


//import type { CartItem } from "./types";
//OR
// type CartItem = {
//   name: string;
//   image: string;
//   unitPrice: number;
//   quantity: number;
// };



