import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { User } from "next-auth";

export async function POST(request: Request) {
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

  const userId = user._id;

  const { acceptMessages } = await request.json();

  try {
    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { isAcceptingMessages: acceptMessages }, //isAcceptingMessages (because in JWT you set:)
      { new: true },
    );



    if (!updatedUser)
    {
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
   
    //User Updated
    return Response.json(
      {
        success: true,
        message: "Success: Message acceptance status updated successfully!", updatedUser,
      },
      {
        status: 200,
      }
    )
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

  const userId = user._id;

   try {
     const foundUser = await UserModel.findById(userId)
   if (!foundUser)
    {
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

    //Found User
    return Response.json(
      {
        success: true,
        message: "Success: Message acceptance status found successfully!",
        isAcceptingMessages: foundUser.isAcceptingMessages
      },
      {
        status: 200,
      }
    )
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