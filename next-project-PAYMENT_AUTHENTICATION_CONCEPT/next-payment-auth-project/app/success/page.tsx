// "use client";

// import { PaymentDetails } from "../../lib/types";
// import { useEffect, useState } from "react";
// import { useSearchParams, useRouter } from "next/navigation";

// export default function SuccessPage() {
//   const searchParams = useSearchParams();
//   const sessionId = searchParams.get("session_id");
//   const router = useRouter(); // for programmatic navigation

//   const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(
//     null
//   );

//   const [loading, setLoading] = useState(true);

//   // Step 1: When page loads, Fetch payment details
//   useEffect(() => {
//     if (!sessionId) return;

//     async function fetchPaymentDetails() {
//       try {
//         const res = await fetch(`/api/verify-payment?session_id=${sessionId}`);
//         const data: PaymentDetails = await res.json();
//         setPaymentDetails(data);
//       } catch (error) {
//         console.error("Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchPaymentDetails();
//   }, [sessionId]);

//   // Step 2: Show loading state
//   if (loading) {
//     return (
//       <main className="p-6">
//         <h2>⏳ Loading your order details...</h2>
//       </main>
//     );
//   }

//   // Step 3: If no data found
//   if (!paymentDetails) {
//     return (
//       <main className="p-6">
//         <h2>❌ Payment details not found.</h2>
//       </main>
//     );
//   }

//   // Step 4: Show success details
//   return (
//     <main className="p-6 max-w-3xl mx-auto">
//       <div className="border rounded-lg p-6 shadow-sm">
//         <h1 className="text-2xl font-bold text-green-600 mb-4">
//           ✅ Payment Successful!
//         </h1>

//         <div className="mb-4">
//           <p>
//             <strong>Order ID:</strong>
//             {paymentDetails.id}
//           </p>

//           {/* ✅ FIXED: Safe email display */}
//           <p>
//             <strong>Email:</strong>{" "}
//             {paymentDetails.customer_email || "Email not available"}
//           </p>
//         </div>

//         <h2 className="font-bold mb-2">🛒 Ordered Items:</h2>

//         <div className="border p-3 rounded">

//           {paymentDetails?.items?.length ? (

//             paymentDetails.items.map((item, index) => 
//             (
//               <div key={index} className="mb-2">
//                 <p>📦 {item.description}</p>
//                 <p>
//                   Qty: {item.quantity} | Price: $
//                   {(item.amount_total / 100).toFixed(2)}
//                 </p>
//                 {index !== paymentDetails.items.length - 1 && (
//                   <hr className="my-2" />
//                 )}
//               </div>
//             ))
//           ) : (
//             <p className="text-gray-500">No items found.</p>
//           )}


//         </div>

//         <p className="mt-4 text-lg font-bold">
//           💰 Total Paid: ${paymentDetails.amount_total / 100}
//         </p>
//       </div>

//       {/* NEW BUTTONS :“View Order History” → goes to /orders. “View Invoice” → goes to /invoice/[id] for this payment. */}
//       {/* ✅ FIXED BUTTON LAYOUT */}
//       <div className="flex gap-4 mt-6 justify-center">
//         <button
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           onClick={() => router.push("/orders")}
//         >
//           View Order History
//         </button>

//         <button
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//           onClick={() => router.push(`/invoice/${paymentDetails.id}`)}
//         >
//           View Invoice
//         </button>
//       </div>
//     </main>
//   );
// }








"use client";

import { PaymentDetails } from "../../lib/types";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id"); // get session_id from URL
  const router = useRouter();

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch payment details when page loads
  useEffect(() => {
    if (!sessionId) return;

    async function fetchPaymentDetails() {
      try {
        const res = await fetch(`/api/verify-payment?session_id=${sessionId}`);
        if (!res.ok) throw new Error("Failed to fetch payment details");
        const data: PaymentDetails = await res.json();
        setPaymentDetails(data);
      } catch (error) {
        console.error("Error fetching payment details:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPaymentDetails();
  }, [sessionId]);

  // Loading state
  if (loading) {
    return (
      <main className="p-6 text-center">
        <h2>⏳ Loading your order details...</h2>
      </main>
    );
  }

  // If paymentDetails not found
  if (!paymentDetails) {
    return (
      <main className="p-6 text-center">
        <h2>❌ Payment details not found.</h2>
        <button
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => router.push("/")}
        >
          Go Home
        </button>
      </main>
    );
  }

  // Success page display
  return (
    <main className="p-6 max-w-3xl mx-auto text-white">
      <div className="border rounded-lg p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          ✅ Payment Successful!
        </h1>

        <p><strong>Order ID:</strong> {paymentDetails.id}</p>
        <p><strong>Email:</strong> {paymentDetails.customer_email || "Not available"}</p>

        <h2 className="font-bold mt-4 mb-2">🛒 Ordered Items:</h2>
        <div className="border p-3 rounded">
          {paymentDetails.items?.length ? (
            paymentDetails.items.map((item, index) => (
              <div key={index} className="mb-2">
                <p>📦 {item.description}</p>
                <p>Qty: {item.quantity} | Price: ${(item.amount_total / 100).toFixed(2)}</p>
                {index !== paymentDetails.items.length - 1 && <hr className="my-2" />}
              </div>
            ))
          ) : (
            <p className="text-gray-500">No items found.</p>
          )}
        </div>

        <p className="mt-4 text-lg font-bold">
          💰 Total Paid: ${(paymentDetails.amount_total / 100).toFixed(2)}
        </p>
      </div>

      {/* TWO BUTTON WORKINGS: View Order History &  View Invoice */}
      <div className="flex gap-4 mt-6 justify-center">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => router.push("/orders")}
        >
          View Order History
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={() => router.push(`/invoice/${paymentDetails.id}`)}

        >
          View Invoice
        </button>
      </div>
    </main>
  );
}
