
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { OrigameIcon } from '@/components/icons';

export default function ServicesSection() {
    const services = [
        {
          title: 'UX/UI Design & Development',
          description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging digital experiences.',
          image: 'https://img.freepik.com/free-vector/website-designer-concept-illustration_114360-352.jpg',
          imageHint: 'design laptop',
          href: '/services/ux-ui-design'
        },
        {
          title: 'Web Development',
          description: 'We build high-performance, scalable web applications tailored to your business needs.',
          image: 'https://img.freepik.com/free-vector/web-development-concept-with-programmer-ar_107791-17049.jpg',
          imageHint: 'coding screen',
          href: '/services/web-development'
        },
        {
          title: 'Digital Marketing',
          description: 'Our digital marketing services are designed to increase your online visibility and drive traffic.',
          image: 'https://img.freepik.com/free-vector/marketing-concept-illustration_114360-394.jpg',
          imageHint: 'marketing chart',
          href: '/services/digital-marketing'
        },
        {
          title: 'Branding & Identity',
          description: 'We craft memorable brand identities that resonate with your audience and stand the test of time.',
          image: 'https://img.freepik.com/free-vector/branding-concept-illustration_114360-1282.jpg',
          imageHint: 'brand moodboard',
          href: '/services/branding-identity'
        },
      ];

    return (
        <section id="services" className="animated-section py-20 md:py-32">
            <div className="container">
                <div className="mb-9 md:text-left">
                  <p className="section-title text-muted-foreground">Explore</p>
                  <h2 className="section-title text-4xl md:text-5xl font-bold tracking-tight">Services</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {services.map((service, index) => (
                    <Link key={index} href={service.href} className="group">
                        <Card className="section-content bg-card border-border/50 group-hover:border-primary/50 group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 rounded-2xl overflow-hidden h-full">
                        <CardContent className="p-10 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start h-full">
                            <div className="flex flex-col gap-6 justify-between h-full">
                                <div className="space-y-4">
                                    <OrigameIcon className="w-8 h-8 text-foreground" />
                                    <h3 className="font-bold text-xl">{service.title}</h3>
                                    <p className="text-muted-foreground text-sm">{service.description}</p>
                                </div>
                                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="hidden md:flex items-center justify-center h-full">
                                <Image src={service.image} alt={service.title} data-ai-hint={service.imageHint} width={200} height={200} className="rounded-lg object-cover aspect-square" />
                            </div>
                        </CardContent>
                        </Card>
                    </Link>
                  ))}
                </div>
              </div>
        </section>
    )
}
