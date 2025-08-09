
"use client"

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {

  return (
    <section id="home" className="animated-section relative pt-32 pb-16 md:pt-40 md:pb-12 bg-background overflow-hidden">
       <div aria-hidden="true" className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl opacity-30 animate-pulse animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/2 w-[50rem] h-[50rem] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-full filter blur-3xl opacity-50"></div>
      </div>
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-none mx-auto lg:mx-0 text-center lg:text-left">
            <h1 className="section-title text-4xl sm:text-6xl md:text-[1.6cm] lg:text-[1.7cm] font-instrument-sans font-bold tracking-tighter text-foreground leading-tight">
              Crafting your fantasies with a twist of {" "} <br />
              <span className="text-primary font-pattaya text-6xl sm:text-7xl md:text-[2cm] lg:text-8xl inline-block lg:ml-[5.3cm]">
                #creativity
              </span>
            </h1>
          </div>
          <div className="flex flex-col items-center lg:items-start lg:pl-24 lg:pt-24 gap-8">
            <p className="section-content text-muted-foreground max-w-md text-center lg:text-left">
              We are more than just a design studio—we are a
              creative powerhouse dedicated to transforming ideas
              into stunning visuals and immersive experiences.
            </p>
            <Link href="/contact" >
              <div className="section-content">
                <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/80 shadow-lg px-8 py-6 md:text-lg">
                  Learn More <ArrowRight className="ml-2" />
                </Button>
              </div>
            </Link>
          </div>
        </div>
        <div className="mt-16 section-content relative">
          <Image
            src="https://images.unsplash.com/photo-1637164153353-ef260e2e7e7e?q=80&w=1318"
            alt="Lithodeme Residence"
            data-ai-hint="modern architecture"
            quality={100}
            width={1200}
            height={600}
            className="rounded-lg shadow-lg w-full h-[6cm] md:h-[12cm] object-cover aspect-[2/1]"
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-background/50 backdrop-blur-sm p-3 sm:p-4 rounded-md text-foreground">
            <div className='flex items-center'>
              <div className='w-2 h-2 rounded-full bg-foreground mr-2'></div>
              <h3 className="font-semibold text-sm sm:text-base">Origame.in</h3>
            </div>
            <p className="text-xs sm:text-sm">The future of Crafting</p>
          </div>
        </div>
      </div>
    </section>
  )
}
