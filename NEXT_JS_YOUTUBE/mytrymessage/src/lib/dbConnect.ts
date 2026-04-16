

import mongoose from "mongoose";

//isConnected Optional if it come then offcourse in number format
type ConnectionObject = {
    //type
    isConnected?: number  
}

//ConnectionObject initially empty
const connection: ConnectionObject  = {}

//return Promise, ignore datatype that's why void
async function dbConnect(): Promise<void> 
{
   if(connection.isConnected)
   {
    console.log("Already Connected To Database!");
    return
   }

   //If not , try to connect it
   try
   {
    const db = await mongoose.connect(process.env.MONGODB_URI || '')
    console.log(db);
    console.log(db.connections[0]);
    
    connection.isConnected = db.connections[0].readyState

    console.log("Database Connected Successfully!");

   } catch (err){
      console.log("DB connection failed" , err);
      process.exit(1)
   }
}

export default dbConnect;





// IN Postman::
// 4️⃣ POST request in Postman

// Method: POST

// URL: http://localhost:3000/api/sign-up

// Headers:

// Content-Type: application/json


// Body → raw → JSON:

// {
//   "username": "puja123",
//   "email": "puja123@gmail.com",
//   "password": "Password@123"
// }

//MongoDB Atlas::
//MONGODB_URI=mongodb+srv://puja12patra:luci1234@mystrymsg.mmnviv7.mongodb.net/mystrymsg

//Here mystrymsg is the Db name


