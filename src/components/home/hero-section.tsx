
"use client"

import { Button } from '@/components/ui/button';
import { AsteriskIcon } from '@/components/icons';
import Image from 'next/image';

export default function HeroSection() {

    return (
        <section id="home" className="hero-section relative pt-32 pb-16 md:pt-48 md:pb-24 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
              <div className="max-w-xl mx-auto lg:mx-0">
                <h1 className="hero-title text-3xl sm:text-2xl md:text-7xl font-bold ml-10xl font-san tracking-tighter text-foreground leading-tight">
                    Crafting your fantasies with a twist of  <span className="inline-flex items-center"><AsteriskIcon className="w-8 h-8 md:w-12 md:h-12 text-primary mx-2" /> creativity</span>
                </h1>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-8">
                <p className="hero-subtitle sm:text-[0.5xl] text-lg text-muted-foreground max-w-md">
                    We are more than just a design studio—we are a creative powerhouse dedicated to transforming ideas into stunning visuals and immersive experiences.
                </p>
                <div className="hero-cta-group">
                    <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg px-8 py-6 text-lg">
                        Start Project
                    </Button>
                </div>
              </div>
            </div>
             <div className="mt-16 md:mt-24">
                 <Image 
                    src="https://placehold.co/800x400.png" 
                    alt="Team working together"
                    data-ai-hint="teamwork office"
                    width={800}
                    height={400}
                    className="rounded-2xl shadow-2xl w-full h-auto"
                 />
              </div>
          </div>
        </section>
    )
}
