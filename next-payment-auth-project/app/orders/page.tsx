// 4️⃣ orders/page.tsx

// This is the Order History Page.

// Purpose:

// Fetches all orders from /api/orders.

// Lists them with a link to view invoice.

"use client";

import { useEffect, useState } from "react";
import { Order } from "../../lib/types";

//redirect
import { useRouter } from "next/navigation";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  //redirect
  const router = useRouter();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        const data: Order[] = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  if (loading) {
    return <main className="p-6 text-center">⏳ Loading orders...</main>;
  }

  if (!orders.length) {
    return <main className="p-6 text-center">No orders found.</main>;
  }

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🧾 Order History</h1>

      {orders.map((o) => (
        <div key={o.sessionId} className="border rounded p-4 mb-3 shadow-sm">
          <p>
            <strong>Order ID:</strong> {o.sessionId}
          </p>
          <p>
            <strong>Email:</strong> {o.email}
          </p>
          <p>
            <strong>Total:</strong> ${o.amountTotal.toFixed(2)}
          </p>

          {/* ************ Show ordered items details***********/}
          <div className="mt-2 border-t pt-2">
            <h3 className="font-semibold mb-1">Items:</h3>
            {o.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm mb-1 ">
                <span>📦 {item.name}</span>
                <p className="font-semibold"> Quatity: {item.quantity}</p>
                <span className="font-semibold text-emerald-600">
                  {" "}
                  💰Price: ${item.price.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/*  //redirect  to Home page  */}
      <button
        className="bg-blue-600 text-white  rounded p-3"
        onClick={() => router.push("/")}
      >
        Back To Home Page
      </button>
    </main>
  );
}

//✅ Summary: Shows all orders and allows user to click to see invoice of a specific order.
