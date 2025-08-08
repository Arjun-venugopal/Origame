
"use client"

import { Button } from '@/components/ui/button';
import { AsteriskIcon } from '@/components/icons';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {

  return (
    <section id="home" className="animated-section relative pt-32 pb-16 md:pt-40 md:pb-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-auto mx-auto lg:mx-0">
            <h1 className="section-title text-4xl md:text-6xl lg:text-7xl font-instrument-sans font-bold tracking-tighter text-foreground leading-tight">
              Transforming Spaces with Unparalleled Architectural
            </h1>
          </div>

          <div className="flex flex-col items-start gap-8">
            <p className="section-content text-muted-foreground max-w-md">
                Welcome to ArchArt, where innovation meets elegance in architectural design. With a rich history and a forward-thinking approach, we transform visions into reality.
            </p>
            <div className="section-content">
              <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/80 shadow-lg px-8 py-6 md:text-lg">
                Learn More <ArrowRight className="ml-2"/>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-16 section-content relative">
          <Image
            src="https://placehold.co/1200x600.png"
            alt="Lithodeme Residence"
            data-ai-hint="modern architecture"
            width={1200}
            height={600}
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-background/50 backdrop-blur-sm p-4 rounded-md text-foreground">
             <div className='flex items-center'>
                <div className='w-2 h-2 rounded-full bg-foreground mr-2'></div>
                <h3 className="font-semibold">LITHODEME RESIDENCE</h3>
             </div>
            <p className="text-sm">Crete, Greece</p>
          </div>
        </div>
      </div>
    </section>
  )
}
