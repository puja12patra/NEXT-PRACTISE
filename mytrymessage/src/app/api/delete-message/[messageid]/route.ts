//Use the $pull operator to remove all instances of the a value or values from an array that match a specified condition.

// import { getServerSession } from "next-auth";
// import { authOptions } from "../../auth/[...nextauth]/options";
// import dbConnect from "@/src/lib/dbConnect";
// import UserModel from "@/src/model/User";
// import { User } from "next-auth";


// export async function DELETE(
//   request: Request,
//   { params }: { params: { messageid: string } },
// ) {
//   const messageId = params.messageid;
//   await dbConnect();
//   const session = await getServerSession(authOptions);
//   const user: User = session?.user as User;

//   //Error : If User Not Authenticated
//   if (!session || !session.user) {
//     return Response.json(
//       {
//         success: false,
//         message: "Error: User Not Authenticated",
//       },
//       {
//         status: 401,
//       },
//     );
//   }

//   try {
//     const updatedResult = await UserModel.updateOne(
//       //get the user
//       { _id: user._id },
//       //delete user's array  message: Message[];
//       { $pull: { message: { _id: messageId } } },
//     );

//     if (updatedResult.modifiedCount == 0) //not modifued
//     {
//       return Response.json(
//         {
//           success: false,
//           message: "Error: Message not found Or already deleted",
//         },
//         {
//           status: 404,
//         },
//       );
//     }

//     return Response.json(
//       {
//         success: true,
//         message: "Success: Message Deleted Successfully",
//       },
//       {
//         status: 200,
//       },
//     );
//   } catch (error) {
//      console.log("Error occured in delete message route", error);
//     return Response.json(
//         {
//           success: false,
//           message: "Error: Error in Deleting message",
//         },
//         {
//           status: 500,
//         },
//       );
//   }
// }






import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ messageid: string }> }
) {
  await dbConnect();

  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return Response.json(
      { success: false, message: "User not authenticated" },
      { status: 401 }
    );
  }

  const user = session.user as User;

  try {
    // ✅ IMPORTANT FIX
    const { messageid } = await context.params;

    const messageObjectId = new mongoose.Types.ObjectId(messageid);

    const updatedResult = await UserModel.updateOne(
      { _id: user._id },
      { $pull: { message: { _id: messageObjectId } } }
    );

    if (updatedResult.modifiedCount === 0) {
      return Response.json(
        {
          success: false,
          message: "Message not found or already deleted",
        },
        { status: 404 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "Message deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete message error:", error);
    return Response.json(
      {
        success: false,
        message: "Error deleting message",
      },
      { status: 500 }
    );
  }
}
