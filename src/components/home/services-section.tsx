
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Code, Layers, Smartphone, PenTool } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      icon: PenTool,
      title: 'UX/UI Design & Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging digital experiences.',
      image: 'https://images.unsplash.com/vector-1738163099590-feb564b4f61f?w=600.jpg',
      href: '/services/ux-ui-design'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'We build high-performance, scalable web applications tailored to your business needs.',
      image: 'https://img.freepik.com/free-vector/web-development-concept-with-programmer-ar_107791-17049.jpg',
      href: '/services/web-development'
    },
    {
      icon: Smartphone,
      title: 'Digital Marketing',
      description: 'Our digital marketing services are designed to increase your online visibility and drive traffic.',
      image: 'https://img.freepik.com/free-vector/marketing-concept-illustration_114360-394.jpg',
      href: '/services/digital-marketing'
    },
    {
      icon: Layers,
      title: 'Branding & Identity',
      description: 'We craft memorable brand identities that resonate with your audience and stand the test of time.',
      image: 'https://img.freepik.com/free-vector/branding-concept-illustration_114360-1282.jpg',
      href: '/services/branding-identity'
    },
  ];

  return (
    <section id="services" className="animated-section py-12 md:py-32">
      <div className="container px-4">
        <div className="mb-12">
          <p className="text-muted-foreground section-content">Explore</p>
          <h2 className="text-3xl md:text-5xl font-bold section-title">Services</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Link key={index} href={service.href} className="group service-card">
              <Card className="group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 rounded-2xl overflow-hidden h-full">
                <CardContent className="p-0">
                  {/* Mobile: Vertical */}
                  <div className="flex flex-col sm:hidden p-4 space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg">{service.title}</h3>
                    <div className="w-full h-40 relative">
                      <Image src={service.image} alt={service.title} fill className="object-cover rounded-lg" />
                    </div>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                    <Button variant="outline" size="icon" className="rounded-full w-8 h-8 self-start">
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>

                  {/* Desktop: Horizontal */}
                  <div className="hidden sm:flex">
                    <div className="flex flex-col justify-between p-6 w-1/2">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <service.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-xl">{service.title}</h3>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                      <Button variant="outline" size="icon" className="rounded-full w-10 h-10 mt-6 self-start">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="w-1/2 h-64 relative p-5">
                      <Image src={service.image} alt={service.title} fill className="object-cover rounded-xl" />
                    </div>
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
