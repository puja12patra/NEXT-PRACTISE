//📦 Install old compatible versions
// npm install ai@3.2.1 openai@4.67.3 --legacy-peer-deps
//This need zod old version
// npm uninstall zod
// npm install zod@3.23.8

console.log("✅ suggest-ai-messages API loaded");


import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST() {
  console.log("HF TOKEN:", process.env.GROQ_KEY?.slice(0, 6));

  try {
    
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
         model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "user",
               // 🔥 BELOW IS YOUR PROMPT 🔥
              content:
                "Generate exactly 3 short anonymous messages. Each under 10 words. Separate using || only.",
            },
          ],
          //max_tokens: 60,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("GR Error:", response.status, errorText);
      return NextResponse.json({ message: "AI service error" }, { status: 500 });
    }

    const data = await response.json();

    const text = data?.choices?.[0]?.message?.content;

    if (!text) {
      console.error("Unexpected HF response:", data);
      return NextResponse.json(
        { message: "AI suggestion failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: text });
  } catch (error) {
    console.error("HF Error:", error);
    return NextResponse.json(
      { message: "Free AI service temporarily unavailable" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "HF suggest-ai-messages API working",
  });
}






