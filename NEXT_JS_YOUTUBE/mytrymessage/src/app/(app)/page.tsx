

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center">
//       <h1>Home Page</h1>
//     </div>
//   );
// }

'use client';


import { Mail } from 'lucide-react'; // Assuming you have an icon for messages
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

//npm i embla-carousel-react --save

//npm i embla-carousel-autoplay
import Autoplay from 'embla-carousel-autoplay';
////npx shadcn@latest add switch
import messages from '@/src/messages.json';

//npx shadcn@latest add carousel
import {
  Carousel,
  CarouselContent,
  CarouselItem,

} from '@/components/ui/carousel';

export default function Home() {
   // ✅ messages show in console 
  console.log("Fake messages from messages.json:", messages);
  return (
    <>
      {/* Main content */}
      <main className="grow flex flex-col items-center justify-center px-4 md:px-24 py-12 bg-gray-800 text-white">
        <section className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold">
            Dive into the World of Anonymous Feedback
          </h1>
          <p className="mt-3 md:mt-4 text-base md:text-lg">
            True Feedback - Where your identity remains a secret.
          </p>
        </section>

        {/* ********************* Carousel Content for Messages ****************** */}
        <Carousel
          plugins={[Autoplay({delay: 2000})]}
          className="w-full max-w-lg md:max-w-xl"
        >
          <CarouselContent>
            {/* get all messages from src>messages.json */}
            {messages.map((message, index) => (
              <CarouselItem key={index} className="p-4">
                <Card>
                  {/*  "title": , "content": , "received": */}
                  <CardHeader>
                    <CardTitle>{message.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="flex flex-col md:flex-row items-start space-y-2 md:space-y-0 md:space-x-4">

                    <Mail className="flex shrink-0" />

                    <div>
                      <p>{message.content}</p>
                      <p className="text-xs text-muted-foreground">
                        {message.received}
                      </p>
                    </div>

                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </main>

      {/* Footer */}
      <footer className="text-center p-4 md:p-6 bg-gray-900 text-white">
        © 2023 True Feedback. All rights reserved.
      </footer>
    </>
  );
}
