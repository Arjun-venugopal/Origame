"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ArrowRight, Code, Users, ThumbsUp, Brush } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicesPage() {
    const services = [
        {
          title: 'Website Development',
          description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging digital experiences.',
          image: 'https://placehold.co/400x400.png',
          imageHint: 'coding screen',
          href: '/services/website-development',
          icon: Code,
        },
        {
          title: 'Social Media Promotion',
          description: 'Boosting your brand\'s online presence and engagement through strategic social media campaigns.',
          image: 'https://placehold.co/400x400.png',
          imageHint: 'social media feed',
          href: '/services/social-media-promotion',
          icon: ThumbsUp,
        },
        {
          title: 'Social Media Managing',
          description: 'Engaging your audience effectively with consistent content and community management.',
          image: 'https://placehold.co/400x400.png',
          imageHint: 'social media analytics',
          href: '/services/social-media-managing',
          icon: Users,
        },
        {
          title: 'Creative Design',
          description: 'Bringing your vision to life with style, from branding to UI/UX design.',
          image: 'https://placehold.co/400x400.png',
          imageHint: 'design moodboard',
          href: '/services/creative-design',
          icon: Brush,
        },
      ];

  return (
    <div className="bg-background">
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-48 md:pb-24">
            <div className="container">
                <div className="mb-12 text-center">
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Our Services</h1>
                  <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">We offer a complete range of services to help you achieve your goals, from crafting stunning websites to managing your social media presence.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {services.map((service, index) => (
                    <Card key={index} className="bg-card border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 rounded-2xl overflow-hidden">
                      <Link href={service.href} className="block h-full">
                        <CardContent className="p-6 grid sm:grid-cols-2 gap-6 items-center h-full">
                          <div className="flex flex-col gap-4 justify-between h-full text-center sm:text-left items-center sm:items-start">
                            <div>
                              <div className="mb-4 flex justify-center sm:justify-start">
                                <service.icon className="w-8 h-8 text-primary" />
                              </div>
                              <h3 className="font-bold text-xl mb-2">{service.title}</h3>
                              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                            </div>
                            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 mt-auto">
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex items-center justify-center">
                            <Image src={service.image} alt={service.title} data-ai-hint={service.imageHint} width={200} height={200} className="rounded-lg object-cover aspect-square" />
                          </div>
                        </CardContent>
                      </Link>
                    </Card>
                  ))}
                </div>
              </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
