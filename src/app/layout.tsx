
"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Preloader from '@/components/preloader';
import { useState, useEffect } from 'react';

// export const metadata: Metadata = {
//   title: 'Origame Reimagined',
//   description: 'Crafting Digital Experiences with Precision and Flair.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Origame Reimagined</title>
        <meta name="description" content="Crafting Digital Experiences with Precision and Flair." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Pattaya&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {isClient && loading ? <Preloader onComplete={() => setLoading(false)} /> : null}
        <div style={{ visibility: isClient && loading ? 'hidden' : 'visible' }}>
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
