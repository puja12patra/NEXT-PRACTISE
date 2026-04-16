//How response came as type


import { Message } from "../model/User";

export interface ApiResponse{
    success: boolean;
    message: string;
    isAcceptingMessages?: boolean

    //messages?: Array<Message>
    messages?: Message[]; // ✅ ADD THIS
}

export interface MessageCardProps{
    message: Message;
    onMessageDelete: (messageId: string) => void
}


// export interface Message {
//   _id: string;
//   content: string;
//   createdAt: Date;
// }
