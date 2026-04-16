import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";
import mongoose from "mongoose";

export async function GET() {
  await dbConnect();
  const session = await getServerSession(authOptions);
  const user: User = session?.user as User;

  if (!session || !session.user) {
    return Response.json(
      {
        success: false,
        message: "Error: User Not Authenticated",
      },
      {
        status: 401,
      },
    );
  }

  const userId = new mongoose.Types.ObjectId(user._id);
  try {
    //so many users whoes id same, the advantage is we easily sort it
    const user = await UserModel.aggregate([
      // { $match: { id: userId } }, ✅ MongoDB uses _id, not id
      { $match: { _id: userId } },
      // { $unwind: "$messages"  },
      {
        $unwind: {
          path: "$message",//// ✅ FIXED (singular)
          preserveNullAndEmptyArrays: true, // 🔥 KEY FIX for Preserve empty messages
        },
      },
      { $sort: { "message.createdAt": -1 } },
      { 
        $group: { 
          _id: "$_id", 
          messages: { $push: "$message" } //// ✅ FIXED (singular)
        } 
      },
    ]);

    if (!user || user.length === 0) {
      return Response.json(
        {
          success: false,
          message: "Error: User Not Found",
        },
        {
          status: 404,
        },
      );
    }

    // return Response.json(
    //   {
    //     success: true,
    //     //message: "Success: User Found",
    //     messages: user[0].messages,
    //   },
    //   {
    //     status: 200,
    //   },
    // );

    // ✅ PUT THIS LINE HERE 👇
    const messages = user[0]?.messages?.filter(Boolean) ?? [];

    console.log("ALL MESSAGES:", messages.length);


    // ✅ RETURN CLEAN DATA of messages
    return Response.json(
      {
        success: true,
        messages,
      },
      { status: 200 },
    );

  } catch (error) 
  {
    console.log("Unexpected Error occured", error);

    return Response.json(
      {
        success: false,
        message: "Error: User Not Authenticated",
      },
      {
        status: 500,
      },
    );
  }
}
