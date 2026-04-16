// 📁 2️⃣ API Route → /app/api/db-status/route.ts

// This API will:
// connect DB
// return connection status to browser

// import { NextResponse } from "next/server";
// import { connectDB, getDBStatus } from "@/lib/dbConnect";

// export async function GET() {
//   try {
//     await connectDB();

//     return NextResponse.json(
//         {
//           success: true,
//           message: "MongoDB connected successfully",
//           connected: getDBStatus(),
//         },
//         { status: 200 }
//    );
//   } catch (error) {
//     console.log("Error to get MongoDB connection failed", error);
//     return NextResponse.json(
//       {
//         success: false,
//         message: "MongoDB connection failed",
//       },
//       { status: 500 },
//     );
//   }
// }


//************************POSTGRES CONNECTION******************** */
import { NextResponse } from "next/server";
import { connectDB, getDBStatus } from "@/lib/postgresdbConnect";

export async function GET() {
  try {
    await connectDB();
   

    return NextResponse.json(
        {
          success: true,
          message: "POSTGRES connected successfully",
          connected: getDBStatus(),
        },
        { status: 200 }
   );
  } catch (error) {
    console.log("Error to get POSTGRES connection failed", error);
    return NextResponse.json(
      {
        success: false,
        message: "POSTGRES connection failed",
      },
      { status: 500 },
    );
  }
}