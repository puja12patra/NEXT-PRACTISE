"use client"

import { SessionProvider } from "next-auth/react";

////Typescript:: children type -> React.ReactNode
export default function AuthProvider({children}: {children: React.ReactNode;} )
{
    return (
        <SessionProvider >
           {children}
        </SessionProvider>
    )
}