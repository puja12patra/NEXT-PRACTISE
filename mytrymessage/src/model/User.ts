
import mongoose, {Schema, Document} from "mongoose";

///////////FOR MESSAGE////////////////////////
export interface Message extends Document
{
  content: string;
  createdAt: Date;
}

const MessageSchema: Schema<Message> = new Schema({

    content:{
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

///////////FOR USER////////////////////////
export interface User extends Document
{
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;

  message: Message[];
}

const UserSchema: Schema<User> = new Schema({

    username:{
        type: String,
        required: [true, "Username is required"],
        trim: true,
        unique: true
    },

    email:{
        type: String,
        required: [true, "Username is required"],
         unique: true,
         match: [/.+\@.+\..+/ , "Please use a valid email"]

        //  .+   \@   .+   \.   .+
        //  Means:

        //  .+ → one or more characters (before @)

        //  @ → must contain an @

        //  .+ → one or more characters (after @)

        //  . → must contain a dot

        //  .+ → one or more characters (after the dot)
    },

    password:{
        type: String,
        required: [true, "Password is required"],
    },

    verifyCode:{
         type: String,
        required: [true, " verify Code is required"],
    },

    verifyCodeExpiry:{
         type: Date,
        required: [true, " verify Code Expiry is required"],
    },

    isVerified:{
        type: Boolean,
         default: false
    },

    isAcceptingMessages:{
        type: Boolean,
        default: true
    },

    message: [MessageSchema]
})

//This line prevents that error.
// In Next.js (especially App Router):
// Files run multiple times (hot reload, server actions, API routes)
// Mongoose throws an error if you try to create the same model twice

//We forcefully tell mongoose.models.User as User Model

//existingModel || createNewModel
//i,e If mongoose.models.User exists, use it ||  Otherwise, create a new model

// Creates a new Mongoose model named "User"

// "User" → model name
// UserSchema → schema definition
// <User> → TypeScript interface

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User" , UserSchema)

export default UserModel