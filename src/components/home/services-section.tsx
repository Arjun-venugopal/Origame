
"use client"

import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicesSection() {
  const services = [
    {
      title: 'Web Design',
      description: 'Make the appearance of website pages so that they look so beautiful and pleasing to the eye.',
      href: '/services/web-development',
      highlight: true,
    },
    {
      title: 'UI/UX Design',
      description: 'Defines the experience that users will have when interacting with the company, its services, and its products.',
      href: '/services/ux-ui-design',
      highlight: false,
    },
    {
      title: 'Brand Design',
      description: 'Help design all branding according to the business realm. Designers design designs that accurately reflect the products being marketed.',
      href: '/services/branding-identity',
      highlight: false,
    },
    {
      title: 'Graphic Design',
      description: 'A graphic designer creates work for publishers, print and electronic media, such as brochures and advertisements.',
      href: '#', // Assuming no specific page for graphic design yet
      highlight: false,
    },
  ];

  return (
    <section id="services" className="animated-section py-20 md:py-32 bg-background">
      <div className="container px-4">
        <div className="flex justify-between items-center mb-12">
            <div className='flex flex-col gap-2'>
                <h2 className="text-3xl md:text-4xl text-center md:text-left font-bold section-title">OUR SERVICES</h2>
                <p className="text-muted-foreground section-content text-center md:text-left text-sm ">This is part of our service that can give you satisfaction.</p>
            </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="section-content">
                <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1636907312269-d1facecaf8a7?q=80&w=764" 
                    alt="Find your place" 
                    data-ai-hint="modern architecture website" 
                    fill 
                    quality={100}
                    className="object-cover " />
                </div>
            </div>
            <div className="section-content space-y-4">
                {services.map((service, index) => (
                    <Link href={service.href} key={index} className="group service-card block">
                        <div className={`border-b border-border py-6 transition-all duration-300 group-hover:border-primary`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <span className="text-muted-foreground text-sm">0{index+1}</span>
                                    <div className="flex flex-col">
                                        <h3 className={`text-2xl md:text-3xl font-semibold transition-colors duration-300 ${service.highlight ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                                            {service.title}
                                        </h3>
                                        <p className="text-muted-foreground mt-2 text-sm md:text-base">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                                <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all duration-300 ${service.highlight ? 'bg-[#006BFF]' : 'bg-transparent group-hover:bg-[#006BFF]'}`}>
                                    <ArrowUpRight className={`w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${service.highlight ? 'text-white' : 'text-foreground group-hover:text-white'}`} />
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </section>
  )
}
