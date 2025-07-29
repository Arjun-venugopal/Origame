"use client"

import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
    const heroFeatures = [
        { text: "Elite coaching for all ages", icon: CheckCircle },
        { text: "State of the art facilities", icon: CheckCircle },
        { text: "Personalized training plans", icon: CheckCircle },
        { text: "Proven track record", icon: CheckCircle },
      ]

    return (
        <section id="home" className="hero-section relative min-h-screen flex items-center justify-center pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image 
              src="https://placehold.co/1920x1080.png" 
              alt="Abstract background" 
              data-ai-hint="abstract red orange black"
              layout="fill" 
              objectFit="cover"
              className="opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
          </div>
          <div className="container">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="hero-title text-4xl md:text-7xl font-bold tracking-tight text-foreground leading-tight">
                Crafting your fantasies<br /> with a twist of creativity
              </h1>
              <p className="hero-subtitle mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                We are more than just a design studio—we are a creative powerhouse dedicated to transforming ideas into stunning visuals and immersive experiences.
              </p>
              <div className="hero-cta-group mt-8 flex items-center justify-center gap-6">
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg px-8 py-6 text-lg">
                  Start Project
                </Button>
              </div>

              <div className="hero-features mt-16 pt-8 border-t border-border/20">
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                   {heroFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center justify-center gap-2">
                         <feature.icon className="w-5 h-5 text-accent" />
                         <span className="text-sm text-muted-foreground">{feature.text}</span>
                      </div>
                   ))}
                 </div>
              </div>
            </div>
          </div>
        </section>
    )
}
