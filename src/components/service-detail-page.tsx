
"use client"

import Header from '@/components/header';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

interface Feature {
    title: string;
    description: string;
}

interface Service {
    title: string;
    description: string;
    image: string;
    imageHint: string;
    features: (string | Feature)[];
}

interface ServiceDetailPageProps {
    service: Service;
    children: React.ReactNode;
}

export default function ServiceDetailPage({ service, children }: ServiceDetailPageProps) {
  const { title, description, image, imageHint, features } = service;

  return (
    <div className="bg-background">
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-secondary">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    {children}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
                </div>
                <p className="text-lg text-muted-foreground">{description}</p>
                <Link href="/contact">
                  <Button size="lg" className="mt-8">Get Started</Button>
                </Link>
              </div>
              <div className="order-first md:order-last">
                <Image src={image} alt={title} data-ai-hint={imageHint} width={400} height={300} className="rounded-lg shadow-2xl w-full h-auto object-cover aspect-[4/3]" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What's Included?</h2>
              <p className="mt-4 text-muted-foreground">Our {title} service is comprehensive, covering all you need to succeed.</p>
            </div>
            <div className="mt-12 max-w-3xl mx-auto">
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mr-4 mt-1">
                      <Check className="w-4 h-4" />
                    </div>
                    {typeof feature === 'string' ? (
                        <span className="text-lg text-foreground">{feature}</span>
                    ) : (
                        <div className="flex flex-col">
                            <span className="text-lg font-semibold text-foreground">{feature.title}</span>
                            <span className="text-muted-foreground">{feature.description}</span>
                        </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

         <section className="py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="bg-primary rounded-lg shadow-2xl p-8 sm:p-12 text-center text-primary-foreground">
              <h2 className="text-2xl sm:text-3xl font-bold">Ready to elevate your project?</h2>
              <p className="mt-4 max-w-2xl mx-auto">Let's discuss how our {title} service can help you achieve your goals.</p>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
