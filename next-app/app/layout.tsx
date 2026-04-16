
import Navbar from "./components/Navbar"
import "./globals.css";

import type { Metadata } from 'next';

//import { Inter } from 'next/font/google';
import { Roboto } from 'next/font/google';
//const inter = Inter({ subsets: ['latin'] });
const roboto = Roboto({subsets: ["latin"]});




export const metadata: Metadata = {
  title: 'Next.js Project',
  description: 'A Next.js project with TypeScript and TailwindCSS.',
  keywords: 'Next.js, Typescript, TailwindCSS',
};



export default function RootLayout({children}:{children: React.ReactNode}){
  return <html lang="en">
   <body  className={roboto.className}>
    {/* <body  className={inter.className}> */}
      {/* <nav>Hello</nav> */}
      <Navbar />

     <main className='max-w-3xl mx-auto py-10'> {children}</main>
    </body>
  </html>
}