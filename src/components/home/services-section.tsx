
"use client"

import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { itemVariants } from '../home-page';

export default function ServicesSection() {
  const services = [
    {
      title: 'Web Design',
      description: 'Design and develop visually stunning, responsive websites that engage users and drive results.',
      href: '/services/web-development',
      highlight: true,
    },
    {
      title: 'UI/UX Design',
      description: 'Create intuitive and user-focused interfaces that deliver seamless digital experiences.',
      href: '/services/ux-ui-design',
      highlight: false,
    },
    {
      title: 'Digital Marketing',
      description: 'Boost your online presence with targeted campaigns, SEO, and social media strategies.',
      href: '/services/digital-marketing',
      highlight: false,
    },
    {
      title: 'Branding & Identity',
      description: 'Craft a unique brand identity with compelling visuals and a memorable design language.',
      href: '/services/branding-identity', 
      highlight: false,
    },    
  ];

  return (
    <section id="services" className="py-20 md:py-20 bg-background">
      <div className="container px-4">
        <motion.div variants={itemVariants} className="flex justify-between items-center mb-12">
            <div className='flex flex-col gap-2'>
                <h2 className="text-3xl md:text-4xl text-center md:text-left font-bold">OUR SERVICES</h2>
                <p className="text-muted-foreground text-center md:text-left text-sm ">This is part of our service that can give you satisfaction.</p>
            </div>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div variants={itemVariants}>
                <div className="relative w-full h-[300px] md:h-[500px] rounded-3xl overflow-hidden">
                    <Image src="https://www.freepik.com/free-vector/school-supplies-abstract-concept-vector-illustration-back-school-shopping-list-online-wholesale-kids-stationery-verified-supplier-materials-buy-classroom-equipment-abstract-metaphor_24070838.htm" 
                    alt="Find your place" 
                    data-ai-hint="services" 
                    fill 
                    quality={100}
                    className="object-cover " />
                </div>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-1">
                {services.map((service, index) => (
                    <Link href={service.href} key={index} className="group service-card block">
                        <div className={`border-b border-border py-4 transition-all duration-300 group-hover:border-primary`}>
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
            </motion.div>
        </div>
      </div>
    </section>
  )
}
