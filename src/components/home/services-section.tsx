
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Code, Layers, Smartphone, PenTool, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      icon: PenTool,
      title: 'UX/UI Design & Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging digital experiences.',
      image: 'https://images.unsplash.com/vector-1738163099590-feb564b4f61f?w=600.jpg',
      imageHint: 'design laptop',
      href: '/services/ux-ui-design'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'We build high-performance, scalable web applications tailored to your business needs.',
      image: 'https://img.freepik.com/free-vector/web-development-concept-with-programmer-ar_107791-17049.jpg',
      imageHint: 'coding screen',
      href: '/services/web-development'
    },
    {
      icon: Smartphone,
      title: 'Digital Marketing',
      description: 'Our digital marketing services are designed to increase your online visibility and drive traffic.',
      image: 'https://img.freepik.com/free-vector/marketing-concept-illustration_114360-394.jpg',
      imageHint: 'marketing chart',
      href: '/services/digital-marketing'
    },
    {
      icon: Layers ,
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
        <div className="mb-12 md:text-left">
          <p className="section-title text-muted-foreground">Explore</p>
          <h2 className="section-title text-4xl md:text-5xl font-bold tracking-tight">Services</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Link key={index} href={service.href} className="group">
              <Card className="section-content bg-card border-border/50 group-hover:border-primary/50 group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 rounded-2xl overflow-hidden h-full">
                <CardContent className="p-0 flex items-stretch h-full w-auto">
                  <div className="flex flex-col justify-between p-6 w-1/2">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                        <service.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold md:text-[0.5cm] sm:text-[0.8cm]">{service.title}</h3>
                      <p className="text-muted-foreground text-sm">{service.description}</p>
                    </div>
                    <Button variant="outline" size="icon" className="rounded-full w-10 h-10 mt-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="relative w-1/2 h-full">
                    <Image src={service.image} alt={service.title} data-ai-hint={service.imageHint} layout="fill" className="object-cover p-5 rounded-[1cm]" />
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
