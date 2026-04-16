import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import { z } from "zod";
import { usernameValidation } from "@/src/schemas/signUpSchema";

const UsernameQuerySchema = z.object({
  username: usernameValidation,
});

export async function GET(request: Request) {

  //👉🔎🟨  Use this in other routes:
  if(request.method !== "GET")
  {
    return Response.json(
        {
          success: false,
          message: "Error: Only GET method allowed, Other method not allowed"
        },
        {
          status: 405,
        }
    );
  }




  await dbConnect();

  try {
    const { searchParams } = new URL(request.url);
    const queryParam = {
      username: searchParams.get("username"), //localhost:3000/api/check-username-unique?username=puja
    };

    //Validate with zod
    const result = UsernameQuerySchema.safeParse(queryParam);
    console.log(result);

    //When not success
    if (!result.success) {
      const usernameErrors = result.error.format().username?._errors || [];
      return Response.json(
        {
          success: false,
          message: (usernameErrors?.length > 0) ?  usernameErrors.join(', ') : "Error: Invalid username"
        },
        {
          status: 400,
        }
      );
    }
    //When success
    const {username} = result.data
    const existingVerifiedUser = await UserModel.findOne({username , isVerified: true})
    if(existingVerifiedUser)
    {
        return Response.json(
        {
          success: false,
          message: "Error: Username already taken"
        },
        {
          status: 400,
        }
      );
    }
    return Response.json(
        {
          success: true,
          message: "Success: Username is Unique"
        },
        {
          status: 400,
        }
    );




  } catch (error) {
    console.error("Error checking username", error);
    return Response.json(
      {
        success: false,
        message: "Error: Error checking username",
      },
      {
        status: 500,
      }
    );
  }
}
