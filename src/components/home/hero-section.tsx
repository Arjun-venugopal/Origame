"use client"

import { Button } from '@/components/ui/button';
import { AwardIcon } from '@/components/icons';
import Image from 'next/image';

export default function HeroSection() {

    return (
        <section id="home" className="hero-section relative min-h-screen flex items-center bg-background">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="hero-title text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-tight">
                    Crafting Digital Experiences
                </h1>
                <p className="hero-subtitle mt-6 text-lg text-muted-foreground">
                    with Precision and Flair.
                </p>
                <div className="hero-cta-group mt-8 flex items-center gap-4">
                    <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg px-8 py-6 text-lg">
                        Get Started
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg">
                        Our Process
                    </Button>
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                 <Image 
                    src="https://placehold.co/600x600.png" 
                    alt="Origami bird"
                    data-ai-hint="origami bird"
                    width={500}
                    height={500}
                    className="rounded-full shadow-2xl"
                 />
                 <div className="absolute -bottom-16 -right-16">
                    <AwardIcon className="w-48 h-48 text-primary animate-spin-slow" />
                 </div>
              </div>
            </div>
          </div>
        </section>
    )
}
