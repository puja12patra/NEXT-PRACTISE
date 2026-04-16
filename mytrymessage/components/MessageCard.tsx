// "use client";
// //npx shadcn@latest add card
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";

// //npx shadcn@latest add alert-dialog
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog";
// //the toast component has been deprecated . use sonner component insted.
// //npx shadcn@latest add sonner
// //Usage
// import { toast } from "sonner";

// import { X } from "lucide-react";
// import { ApiResponse, MessageCardProps } from "@/src/types/ApiResponse";
// import axios, { AxiosError } from "axios";

// function MessageCard({ message, onMessageDelete }: MessageCardProps) {
//   const handleDeleteConfirm = async () => {
//     try {
//       const response = await axios.delete<ApiResponse>(
//         //And your axios call should also use string:
//         // `/api/delete-message/${message._id}`,
//         `/api/delete-message/${message._id.toString()}`,
//       );
//       //success toast
//       toast.success(response.data.message, {
//         description: "successfully created messages",
//       });

//       //Convert ObjectId → string at the call site
//       //onMessageDelete(message._id);
//       onMessageDelete(message._id.toString());
//     } catch (error) {
//       const axiosError = error as AxiosError<ApiResponse>;
      
//       //error toast
//       toast.error("Error", {
//         description:
//           axiosError.response?.data?.message ?? "Failed to delete message",
//       });
//     }
//   };

//   return (
//     <Card className="w-full max-w-sm">
//       <CardHeader>
//         <CardTitle>Login to your account</CardTitle>

//         <AlertDialog>
//           <AlertDialogTrigger asChild>
//             <Button variant="destructive">
//               <X className="w-5 h-5" />
//             </Button>
//           </AlertDialogTrigger>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>

//               <AlertDialogDescription>
//                 This action cannot be undone. This will permanently delete this
//                 message.
//               </AlertDialogDescription>
//             </AlertDialogHeader>

//             <AlertDialogFooter>
//               <AlertDialogCancel>Cancel</AlertDialogCancel>

//               <AlertDialogAction onClick={handleDeleteConfirm}>
//                 Continue
//               </AlertDialogAction>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>
//       </CardHeader>

//       <CardContent>
//         <p className="text-sm text-muted-foreground">
//           {message.content}
//         </p>

//         <p className="mt-2 text-xs text-gray-400">
//           {new Date(message.createdAt).toLocaleString()}
//         </p>
//       </CardContent>
//     </Card>
//   );
// }

// export default MessageCard;



"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { ApiResponse, MessageCardProps } from "@/src/types/ApiResponse";

function MessageCard({ message, onMessageDelete }: MessageCardProps) {
  const handleDeleteConfirm = async () => {
    try {
      const res = await axios.delete<ApiResponse>(
        `/api/delete-message/${message._id.toString()}`
      );

      toast.success(res.data.message);
      onMessageDelete(message._id.toString());
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast.error("Delete failed", {
        description:
          axiosError.response?.data?.message ?? "Something went wrong",
      });
    }
  };

  return (
    <Card className="border rounded-lg">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          {/* LEFT CONTENT */}
          <div>
            <p className="text-sm font-medium text-gray-900">
              {message.content}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(message.createdAt).toLocaleString()}
            </p>
          </div>

          {/* DELETE BUTTON */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size="icon"
                variant="destructive"
                className="h-7 w-7"
              >
                <X className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete message?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteConfirm}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}

export default MessageCard;



