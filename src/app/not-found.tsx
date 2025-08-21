
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function NotFound() {
  return (
    <div className="bg-background">
      <Header />
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-128px)] bg-background text-foreground text-center px-4 py-16">
        <div className="max-w-lg">
          <div className="relative w-full h-64 mb-8">
            <Image
              src="https://images.unsplash.com/photo-1594322436404-5a0526db4d13?q=80&w=1129"
              alt="404 Not Found illustration"
              data-ai-hint="lost robot"
              layout="fill"
              objectFit="contain"
              className="rounded-lg"
            />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-primary tracking-tighter">404</h1>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Oops! Page Not Found.
          </h2>
          <p className="mt-4 text-muted-foreground">
            It seems you've taken a wrong turn. The page you are looking for
            doesn't exist or has been moved.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back Home
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
