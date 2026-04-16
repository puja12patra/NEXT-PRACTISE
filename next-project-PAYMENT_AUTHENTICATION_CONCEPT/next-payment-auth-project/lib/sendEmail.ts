//✅ 9) SEND EMAIL RECEIPT
//npm i --save-dev @types/nodemailer   --->This installs TypeScript type definitions for Nodemailer. ✅

//*** SETUP NodeMailer */
// 2️⃣ How to access App Passwords

// Go to Google App Link Passwords directly: https://myaccount.google.com/apppasswords?pli=1&rapt=AEjHL4NaZ1EP92CqhsXwUdVSkgo39yD0KkdHlywl1isAS08StWdwjjiHvAPTzpwxnZ2Rp_L9fZ5G79RbaBv5ycusqH_ovEesjcA9vzxSIyZquDlY25wlgOk
// Sign in if needed.
//App Name: stripepayment
//Your app password for your device:: gutz uznx ahpz yxaj


import nodemailer from "nodemailer";
import { Order } from "./types";

export async function sendReceipt(order: Order) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      
    },
  });

  const text = `
    ✅ Payment Successful And Order Confirmed!

    Order ID: ${order.sessionId}
    Total Paid: $${order.amountTotal}

    Thanks for your purchase!
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: order.email,
      subject: "Your Order Receipt",
      text,
    });
    console.log("Receipt sent successfully to", order.email);
  } catch (error) {
    console.error("Failed to send receipt:", error);
  }
}
