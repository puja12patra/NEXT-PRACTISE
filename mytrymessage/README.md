This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


<!-- Setup Resend email with Next JS -->
code should effectively handles both scenarios of registering a new user and updating an existing but inverified user account with a new password and verification code.


           IF existingUserBy Email EXISTS THEN 
              <!-- if user Verified -->
              IF existingUserBY Email.isVerified THEN
                 success: false,
              ELSE
                 //save the Update User
              END IF
           ELSE
              //Create a new user with the provided details
              //save the new user
           END IF



## Website Free email API for developers :: https://resend.com/api-keys
name: nextemail
View API Key: re_Vt4h8NoY_HJ2egGGHFrfcZ2VYpmZcsENX




<!-- AI Integration in next Project -->
The Vercel AI SDK
The Vercel AI SDK is an open-source library designed to help developers build conversational, streaming, and chat user interfaces in JavaScript and TypeScript. The SDK supports React/Next.js, 

To install the SDK, enter the following command in your terminal:
npm install ai

Vercel’s AI SDK embraces interoperability, and includes first-class support for OpenAI, LangChain, and Hugging Face Inference. This means that regardless of your preferred AI model provider, you can leverage the Vercel AI SDK to create cutting-edge streaming UI experiences.

```js
import { OpenAIStream, StreamingTextResponse } from 'ai'
import { Configuration, OpenAIApi } from 'openai-edge'

// Create an OpenAI API client (that's edge friendly!)
const config = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
})
const openai = new OpenAIApi(config)
 
// IMPORTANT! Set the runtime to edge
export const runtime = 'edge'
 
export async function POST(req: Request) {
  // Extract the `messages` from the body of the request
  const { messages } = await req.json()
 
  // Ask OpenAI for a streaming chat completion given the prompt
  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    stream: true,
    messages
  })
  // Convert the response into a friendly text-stream
  const stream = OpenAIStream(response)
  // Respond with the stream
  return new StreamingTextResponse(stream)
}
```

Streaming First UI Helpers
The Vercel AI SDK includes React and Svelte hooks for data fetching and rendering streaming text responses. These hooks enable real-time, dynamic data representation in your application, offering an immersive and interactive experience to your users.

Building a rich chat or completion interface now just takes a few lines of code thanks to useChat and useCompletion:
```js 
   'use client'

import { useChat } from 'ai/react'

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat()

  return (
    <div>
      {messages.map(m => (
        <div key={m.id}>
          {m.role}: {m.content}
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <label>
          Say something...
          <input
            value={input}
            onChange={handleInputChange}
          />
        </label>
      </form>
    </div>
  )
}
```

Stream Helpers and Callbacks
We've also included callbacks for storing completed streaming responses to a database within the same request. This feature allows for efficient data management and streamlines the entire process of handling streaming text responses.

```js
export async function POST(req: Request) {
  // ... same as above
 
  // Convert the response into a friendly text-stream
  const stream = OpenAIStream(response, {
    onStart: async () => {
      // This callback is called when the stream starts
      // You can use this to save the prompt to your database
      await savePromptToDatabase(prompt)
    },
    onToken: async (token: string) => {
      // This callback is called for each token in the stream
      // You can use this to debug the stream or save the tokens to your database
      console.log(token)
    },
    onCompletion: async (completion: string) => {
      // This callback is called when the stream completes
      // You can use this to save the final completion to your database
      await saveCompletionToDatabase(completion)
    }
  })
 
  // Respond with the stream
  return new StreamingTextResponse(stream)
}

```

<!-- For  This Project Implement the following below-->

step1: npm i ai openai
step2: Configure your AI Gateway API key
Create a .env.local file -> AI_GATEWAY_API_KEY=xxxxxxxxx

step3: gpt-3.5-turbo-instruct + completions.create() is deprecated in OpenAI v6.
You must use responses.create() instead.
// ✅ The CORRECT way in ai@6 + openai@6

// In ai v6, you do NOT pass the OpenAI SDK instance directly.

// Instead, you use the OpenAI provider from @ai-sdk/openai.


// ✅ Step 1: Install the correct provider
// npm install @ai-sdk/openai


<!-- UI -->
https://ui.shadcn.com/docs/forms

step1: npx shadcn@latest init
step2: npm install react-hook-form @hookform/resolvers
step3: npx shadcn@latest add form
After this, shadcn will create:-->src/components/ui/form.tsx 
Already create button.tsx, form.tsx and label.tsx

step4: 


## step: Add Components:: npx shadcn@latest add button