import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { Message } from "@/src/model/User"; // named export

export async function POST(request: Request) {
  // 1️⃣ Connect to database
  await dbConnect();

  // 2️⃣ Read data from request body
  const { username, content } = await request.json();

  try {
    // 3️⃣ Find user by username
    const user = await UserModel.findOne({ username });

    // 4️⃣ If user does not exist
    if (!user) {
      return Response.json(
        {
          success: false,
          message: "Error: User Not Found",
        },
        { status: 404 },
      );
    }

    // 5️⃣ Debug :(to see DB value) Log the actual value (keep for testing)
    console.log({
      username: user.username,
      isAcceptingMessages: user.isAcceptingMessages,
    });

    //********************************LOGIC FOR isAcceptingMessages***************************************** */
    /*
      6️⃣ IMPORTANT FIX
      --------------------------------
      If the user has `isAcceptingMessages: false`
      we FORCE it to true (DEV FIX).
      This updates the database so next time it stays true.
    */

    /*
      6️⃣ THE FIX: Check if user is accepting messages BEFORE sending
      -----------------------------------------------------------------
      If user has turned off message acceptance, return error immediately
    */
    if (user.isAcceptingMessages === false) {
      return Response.json(
        {
          success: false,
          message: "Cannot send message: Message acceptance is turned off",
        },
        { status: 403 }, // Forbidden - user explicitly blocked messages
      );
    }

    //****************************************************************************************** */

    /*
      7️⃣ If field is missing (old users),
      set it to true. Handle old users with missing field (set to true by default)
      NOT automatic override - just setting default for new users
    */
    if (user.isAcceptingMessages === undefined) {
      user.isAcceptingMessages = true;
      await user.save();
    }

    // 8️⃣ Create new message
    const newMessage = {
      content,
      createdAt: new Date(),
    };

    // 9️⃣ Push message into user's message array
    user.message.push(newMessage as Message);

    // 🔟 Save message in DB
    await user.save();

    // 1️⃣1️⃣ Success response
    return Response.json(
      {
        success: true,
        message: "Message sent successfully",
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error occurred during send message", error);

    // 1️⃣2️⃣ Server error
    return Response.json(
      {
        success: false,
        message: "Error: Internal Server Error",
      },
      { status: 500 },
    );
  }
}
