//✅ 7) SIMPLE INVOICE PAGE
// 1️⃣ invoice/[id]/page.tsx

// This is the Invoice Page for a single order.

// Purpose:

// Fetches one specific order from your database using its sessionId.

// Displays invoice details like email, total paid, and items bought.

//✅Invoice Page (Client Component)
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Order } from "../../../lib/types";

export default function InvoicePage() {
  const params = useParams(); // Get dynamic route param [id]
  const router = useRouter();  // For navigation
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch order from API when page loads
  useEffect(() => {
    if (!params.id) return; // Guard if id is missing

    async function fetchOrder() {
      try {
        const res = await fetch(`/api/invoice?id=${params.id}`);
        if (!res.ok) throw new Error("Invoice not found");
        const data = await res.json();
        setOrder(data); // Save order to state
      } catch (err) {
        console.error("Failed to fetch invoice:", err);
        setOrder(null);
      } finally {
        setLoading(false); // Stop loading spinner
      }
    }

    fetchOrder();
  }, [params.id]);

  // Loading state
  if (loading) return <main className="p-6 text-center">⏳ Loading invoice...</main>;

  // If order not found
  if (!order) return <main className="p-6 text-center text-red-600">❌ Order not found.</main>;

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🧾 Invoice</h1>

      {/* Order summary */}
      <p><strong>Order ID:</strong> {order.sessionId}</p>
      <p><strong>Email:</strong> {order.email}</p>
      <p><strong>Total Paid:</strong> ${order.amountTotal.toFixed(2)}</p>
      <p><strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>

      {/* Items table */}
      <h2 className="mt-4 font-semibold">Items:</h2>
      <div className="border rounded p-3 mt-2">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between mb-1">
            <span>📦 {item.name} (x{item.quantity})</span>
            <span className="font-semibold text-emerald-600">${item.price.toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Back to Orders button */}
      <button
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={() => router.push("/orders")}
      >
        Back to Orders
      </button>
    </main>
  );
}


//✅ Summary: Shows invoice details for a particular order.

// useParams() gets the [id] from URL /invoice/<id>.

// Fetching /api/invoice?id=<id> dynamically.

// Loading / error handled with simple states.