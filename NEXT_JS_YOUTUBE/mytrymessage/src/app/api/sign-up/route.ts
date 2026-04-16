import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
//npm install bcryptjs
import bcrypt from "bcryptjs";//you can securely hash passwords.
import { sendVerificationEmail } from "@/src/helpers/sendVerificationEmail";

//For testing on Browser
// export async function GET() {
//   return Response.json({ ok: true, message: "SIGN-UP API is reachable" });
// }






export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password } = await request.json();

    //Check user's username exist or not
    const existingUserVerifiedByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingUserVerifiedByUsername) {
     
      return Response.json(
        {
          success: false,
          message: "Username already exist",
        },
        {
          status: 400,
        }
      );
    }

    //////////Check user's email exist or not////////
    //IF existingUserByEmail EXISTS THEN
    //IF existingUserByEmail.isVerified THEN
    // SUCCESS: FALSE
    //ELSE
    //Save the Updated User
    //END IF

    //ELSE
    //CREATE a new User with Provided Email
    //Save the new User
    //END IF
    const existingUserVerifiedByEmail = await UserModel.findOne({
      email,
    });
    //generates a 6-digit verification code (OTP).
    //100000  →  999999:: Removes decimals(Generates a decimal number between 0 and 1 THEN Range becomes: 0  →  899999)Converts number to string
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserVerifiedByEmail) {
      if (existingUserVerifiedByEmail.isVerified) {
        return Response.json(
          {
            success: false,
            message: "User already exist with this email",
          },
          {
            status: 400,
          }
        );
      } else {
        //Hashing = converting a password into an irreversible encrypted string
        //password123  →  $2a$10$F6k9Q...x92
        //You cannot get the original password back.
        // | Part       | Meaning                      |
        // | ---------- | ---------------------------- |
        // | `password` | User’s plain password        |
        // | `10`       | Salt rounds (security level) |
        // | `await`    | Hashing is slow → async      |

        const hasedPassword = await bcrypt.hash(password, 10);
        existingUserVerifiedByEmail.password = hasedPassword;
        existingUserVerifiedByEmail.verifyCode = verifyCode;
        existingUserVerifiedByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000)
        await existingUserVerifiedByEmail.save()
      }
    } else {
      //1st time user so have to encrypt pwd
      const hasPassword = await bcrypt.hash(password, 10);

      //Date is stored here as obj that's why store in memory as referance so  write let, const no matter
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1); //valid upto 1 hour for update password

      //save in db
      const newUser = new UserModel({
        username,
        email,
        password: hasPassword,
        verifyCode: verifyCode,
        verifyCodeExpiry: expiryDate,
        isVerified: false,
        isAcceptingMessage: true,

        messages: [],
      });
      await newUser.save();
    }

    //send verification email
    const emailResponse = await sendVerificationEmail(
      email,
      username,
      verifyCode
    );

    //if not success
    if (!emailResponse.success) {
      return Response.json(
        {
          success: false,
          message: emailResponse.message,
        },
        { status: 500 }
      );
    }

    //if success
    return Response.json(
      {
        success: true,
        message: "User registered Successfully. Plz verify your mail",
      },
      { status: 201 }
    );


    //Check user's password exist or not
    // const existingUserVerifiedByPassword = await UserModel.findOne({
    //   password,
    // });

    // if (existingUserVerifiedByPassword) {
    //   return Response.json(
    //     {
    //       success: false,
    //       message: "Username already exist",
    //     },
    //     {
    //       status: 400,
    //     }
    //   );
    // }

  } catch (error) 
  {
    console.log("Error Registering user", error);
    //SHOW IN FRONT_END
    return Response.json(
      {
        success: false,
        message: "Error for registering user",
      },
      {
        status: 500,
      }
    );
  }
}
