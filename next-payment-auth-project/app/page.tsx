"use client"; //convert client or front end

import { checkout } from "../lib/checkout";
import { CartItem } from "../lib/types"; // import type for cart items

export default function Home() {

   const cartItems: CartItem[] = [
    {
      name: "T-shirt",
      image: "https://via.placeholder.com/200",
      unitPrice: 500,
      quantity: 1,
    },
  ];

  return (
    <main>
      <button
        onClick={() => checkout(cartItems)}
        className="bg-orange-600 p-3 m-2 rounded text-white"
      >
        Buy Now
      </button>
    </main>
  );
}




