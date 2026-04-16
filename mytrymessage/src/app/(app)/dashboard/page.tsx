"use client";
import MessageCard from "@/components/MessageCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
//npx shadcn@latest add separator
//npx shadcn@latest add switch
import { Message } from "@/src/model/User";
import { acceptMessageSchema } from "@/src/schemas/acceptMessageSchema";
import { ApiResponse } from "@/src/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { Loader2, RefreshCcw } from "lucide-react";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { User } from "next-auth";

//the toast component has been deprecated . use sonner component insted.
//npx shadcn@latest add sonner
//Usage
import { toast } from "sonner";

function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwitchLoading, setIsSwitchLoading] = useState(false);

  //Delete the message
  const handleDeleteMessage = (messageId: string) => {
    //message._id.toString():: Convert ObjectId → string at the call site
    setMessages(
      messages.filter((message) => message._id.toString() !== messageId),
    );
  };

  //take session
  //const { data: session } = useSession();
  const { data: session, status } = useSession();

  //structure of form
  const form = useForm({
    resolver: zodResolver(acceptMessageSchema),
    defaultValues: {
      acceptMessages: false,
    },
  });

  const { register, watch, setValue } = form;

  const acceptMessages = watch("acceptMessages");

  //-------------------FETCH THE MESSAGE----------------//
  const fetchAcceptMessages = useCallback(async () => {
    setIsSwitchLoading(true);

    try {
      const response = await axios.get<ApiResponse>("/api/accept-messages");

      //Provide a fallback boolean when setting the value
      setValue("acceptMessages", response.data.isAcceptingMessages ?? false);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;

      toast.error(
        axiosError.response?.data.message ?? "Failed to fetch message settings",
      );
    } finally {
      setIsSwitchLoading(false);
    }
  }, [setValue]);

  //-------------GET ALL MESSAGES-------------//
  const getAllAcceptMessages = useCallback(
    async (refresh: boolean = false) => {
      setIsLoading(true);
      setIsSwitchLoading(false);
      try {
        const response = await axios.get<ApiResponse>("/api/get-messages");
        //setMessages(response.data.messages || []);
        // ✅ Correct & type-safe
        setMessages(response.data.messages ?? []);
        

        if (refresh) {
          toast.success("Refreshed Messages", {
            description: "Showing latest messages",
          });
        }
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        toast.error(
          axiosError.response?.data.message ?? "Failed to get message settings",
        );
      } finally {
        setIsLoading(false);
        setIsSwitchLoading(false);
      }
    },
    [setIsLoading, setMessages],
  );

  //------------------COPY URL TO CLIPBOARD--------------------//

  //  const { username } = session.user as User;//import { User } from 'next-auth';

  //  //how to get baseUrl, since client component so window object we easily access
  //   const baseUrl = `${window.location.protocol}//${window.location.host}`;
  //   //my url
  // const profileUrl = `${baseUrl}/u/${username}`;

  const [profileUrl, setProfileUrl] = useState("");
  useEffect(() => {
    if (!session?.user) return;

    const baseUrl = `${window.location.protocol}//${window.location.host}`;
    ////import { User } from 'next-auth';
    const username = (session.user as User)?.username;

    if (username) {
      setProfileUrl(`${baseUrl}/u/${username}`);
    }
  }, [session]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    toast.success("URL Copied!", {
      description: "Profile URL has been copied to clipboard.",
    });
  };

  //----------- Fetch initial state from the server----------------//
  useEffect(() => {
    if (!session || !session.user) return; //If no session

    //get all messages
    getAllAcceptMessages();

    //fetch message
    fetchAcceptMessages();
  }, [session, setValue, fetchAcceptMessages, getAllAcceptMessages]);

  //----------------- Handle switch change------------------------//
  const handleSwitchChange = async () => {
    try {
      const response = await axios.post<ApiResponse>("/api/accept-messages", {
        acceptMessages: !acceptMessages,
      });
      setValue("acceptMessages", !acceptMessages);
      toast.success(response.data.message);
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      toast.error("Error", {
        description:
          axiosError.response?.data.message ??
          "Failed to update message settings",
      });
    }
  };

  //

  if (status === "loading") {
    return <div>Loading dashboard...</div>;
  }

  //if not session Or user
  if (!session || !session.user) {
    return <div>Please Login</div>;
  }

  return (
    <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded w-full max-w-6xl">
      <h1 className="text-4xl font-bold mb-4">User Dashboard</h1>

      {/* <div className="mb-4">
        <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>{" "}
        <div className="flex items-center">
          <input
            type="text"
            value={profileUrl}
            disabled
            className="input input-bordered w-full p-2 mr-2"
          />
          <Button onClick={copyToClipboard}>Copy</Button>
        </div>
      </div> */}

      {/* Render copy section only when URL exists */}
      {profileUrl && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-2">Copy Your Unique Link</h2>
          <div className="flex items-center">
            <input
              type="text"
              value={profileUrl}
              disabled
              className="input input-bordered w-full p-2 mr-2"
            />
            <Button onClick={copyToClipboard}>Copy</Button>
          </div>
        </div>
      )}

      <div className="mb-4">
        <Switch
          {...register("acceptMessages")}
          checked={acceptMessages}
          onCheckedChange={handleSwitchChange}
          disabled={isSwitchLoading}
        />
        <span className="ml-2">
          Accept Messages: {acceptMessages ? "On" : "Off"}
        </span>
      </div>
      <Separator />

      <Button
        className="mt-4"
        variant="outline"
        onClick={(e) => {
          e.preventDefault();
          getAllAcceptMessages(true);
        }}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCcw className="h-4 w-4" />
        )}
      </Button>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.length > 0 ? (
          messages.map((message) => (
            <MessageCard
              //Convert the ObjectId to a string because React only accepts string | number
              key={message._id.toString()}
              message={message}
              onMessageDelete={handleDeleteMessage}
            />
          ))
        ) : (
          <p>No messages to display.</p>
        )}
      </div>
    </div>
  );
}
export default Dashboard;
