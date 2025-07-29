"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ArrowRight } from 'lucide-react';
import { OrigameIcon } from '@/components/icons';
import Image from 'next/image';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Generic section animations
      const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
      sections.forEach((section) => {
        const title = section.querySelector('.section-title');
        const content = section.querySelectorAll('.section-content');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        });

        if (title) {
          tl.fromTo(title, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        }
        
        if (content.length > 0) {
          tl.fromTo(content, 
            { opacity: 0, y: 40 }, 
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }, 
            title ? '-=0.6' : '0'
          );
        }
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: 'UX/UI Design & Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'design laptop',
    },
    {
      title: 'Web Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'coding screen',
    },
    {
      title: 'Digital Marketing',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'marketing chart',
    },
    {
      title: 'Branding & Identity',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'brand moodboard',
    },
  ];

  return (
    <div ref={mainRef} className="bg-background">
      <Header />
      <main>
        <section id="services" className="animated-section py-20 md:py-32">
        <div className="container pt-16">
            <div className="mb-12">
              <p className="text-muted-foreground">Explore</p>
              <h2 className="section-title text-4xl md:text-5xl font-bold tracking-tight">Services</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="section-content bg-card border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 rounded-2xl overflow-hidden">
                  <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="flex flex-col gap-4 justify-between h-full">
                      <div>
                        <div className="mb-4">
                          <OrigameIcon className="w-8 h-8 text-foreground" />
                        </div>
                        <h3 className="font-bold text-xl mb-2">{service.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                      </div>
                      <Button variant="outline" size="icon" className="rounded-full w-10 h-10">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-center">
                       <Image src={service.image} alt={service.title} data-ai-hint={service.imageHint} width={200} height={200} className="rounded-lg object-cover aspect-square" />
                    </div>
                  </CardContent>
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
