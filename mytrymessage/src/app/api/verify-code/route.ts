import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";


export async function POST(request: Request) {
  // Connect to the database
  await dbConnect();

  try {

    const {username, verifyCode: code} = await request.json(); // // 👈 match frontend // 🔥 FIX: map verifyCode → code
   

    const decodedUsername =  decodeURIComponent(username)

    console.log("VERIFY username:", JSON.stringify(username));
    console.log("ALL usernames:",await UserModel.find({}, { username: 1 }));
    // VERIFY username: "two"
    // ALL usernames: [
    // {
    // _id: new ObjectId('6965f3432ff84df7bb4c87fd'),
    // username: 'puja123'
    // }
    // ]


    const user = await UserModel.findOne({username: decodedUsername})

    if(!user)
    {
      return Response.json(
      {
        success: false,
        message: "Error: User not found",
      },
      {
        status: 404,
      }
    );
    }
    

     // Check if the code is correct and not expired
    const isCodeValid = user.verifyCode === code
    const isCodeNotExpire = new Date(user.verifyCodeExpiry) > new Date()

    if(isCodeValid && isCodeNotExpire)
    {
      // Update the user's verification status
      user.isVerified = true
      await user.save()

      return Response.json(
      {
        success: true,
        message: "Success: Account Verified",
      },
      {
        status: 200,
      }
      )
    } else if(!isCodeNotExpire){
       // Code has expired
       return Response.json(
      {
        success: false,
        message: "Error: VerificationCode Expired!Signup again",
      },
      {
        status: 400,
      }
      )
    } else {
       // Code is incorrect
         return Response.json(
      {
        success: false,
        message: "Error: Incorrect Verification Code",
      },
      {
        status: 400,
      }
      )
    }


  } catch (error) {
    console.error("Error verifying user", error);
    return Response.json(
      {
        success: false,
        message: "Error: Error verifying user",
      },
      {
        status: 500,
      }
    );
  }
}
