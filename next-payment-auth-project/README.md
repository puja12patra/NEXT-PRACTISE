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


```js
        app/
    │
    ├── page.tsx               ✅ (Home page)
    │
    ├── success/
    │   └── page.tsx          ✅ (UI page after payment SUCCESS)
    │
    ├── cancel/
    │   └── page.tsx          ✅ (UI page if payment fails/cancels)
    │
    └── api/
        ├── payment/
        │   └── route.ts      ✅ (Stripe checkout session creation)
        │
        └── verify-payment/
            └── route.ts      ✅ (Fetch payment details from Stripe)
```



<!-- ----- DENGEROUS ERROR IN NEXT PROJECT
FATAL: An unexpected Turbopack error occurred. A panic log has been written to C:\Users\PUJA\AppData\Local\Temp\next-panic-c89b224c1e812198f178e1b06dbb2639.log.

To help make Turbopack better, report this error by clicking here.
----- -->
You are using:

Next.js 16.1.2 (Turbopack)

In Next.js 16 → Turbopack is default and cannot be disabled
🔥 Step-by-Step Fix
1️⃣ Stop server

Press:

Ctrl + C

2️⃣ Remove Next 16
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

3️⃣ Install Next 15 (Stable)
npm install next@15 react@18 react-dom@18

4️⃣ Install again
npm install

5️⃣ Start project
npm run dev


Now it will run with:

Next.js 15.x (Webpack)

No Turbopack panic.