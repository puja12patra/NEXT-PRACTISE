import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";

export async function POST(request: Request) {
  await dbConnect();

  // Get current user session
  const session = await getServerSession(authOptions);
  const user: User = session?.user as User;

  // Authentication check - return 401 if not authenticated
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

  // Get user ID from session
  const userId = user._id;

  // Extract acceptMessages from request body
  const { acceptMessages } = await request.json();

  try {
    // Update user document with new message acceptance status
    // { new: true } returns the updated document
    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { isAcceptingMessages: acceptMessages }, //isAcceptingMessages (because in JWT you set:)
      { new: true },
    );

    // Check if update was successful
    if (!updatedUser) {
      
      return Response.json(
        {
          success: false,
          message: "Error: Failed to update user to accept messages",
        },
        {
          status: 401,
        },
      );
    }

    // RETURN SUCCESS RESPONSE WITH UPDATED STATUS
    // Changed from returning 'updatedUser' to 'isAcceptingMessages' for consistency
    //User Updated
    return Response.json(
      {
        success: true,
        message: "Success: Message acceptance status updated successfully!",
        isAcceptingMessages: updatedUser.isAcceptingMessages, // Added for frontend
        //updatedUser,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.log("Failed to update user to accept messages", error);

    return Response.json(
      {
        success: false,
        message: "Error: Failed to update user to accept messages",
      },
      {
        status: 401,
      },
    );
  }
}





export async function GET() {
  await dbConnect();

    // Get current user session
  const session = await getServerSession(authOptions);
  const user: User = session?.user as User;

  // Authentication check - return 401 if not authenticated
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

    // Get user ID from session
  const userId = user._id;

  try {
     // Find user by ID
    const foundUser = await UserModel.findById(userId);
       // Check if user exists
    if (!foundUser) {
      return Response.json(
        {
          success: false,
          message: "Error: Failed to found user to accept messages",
        },
        {
          status: 404,
        },
      );
    }

    // RETURN SUCCESS RESPONSE WITH MESSAGE ACCEPTANCE STATUS
    // Added isAcceptingMessages field for frontend to use
    //Found User
    return Response.json(
      {
        success: true,
        message: "Success: Message acceptance status found successfully!",
        isAcceptingMessages: foundUser.isAcceptingMessages,//added for front end
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.log("Failed to found user to accept messages", error);

    return Response.json(
      {
        success: false,
        message: "Error: Failed to found user to accepting messages",
      },
      {
        status: 500,
      },
    );
  }
}
