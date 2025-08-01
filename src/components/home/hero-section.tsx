
"use client"

import { Button } from '@/components/ui/button';
import { AsteriskIcon } from '@/components/icons';
import Image from 'next/image';

export default function HeroSection() {

  return (
    <section id="home" className="hero-section relative pt-32 pb-16 md:pt-40 md:pb-20 bg-background">
      <div className="container">
        <div className="grid lg:flex gap-8  lg:text-left">
          <div className="max-w-auto mx-auto lg:mx-0">
            <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-instrument-sans font-bold ml-10xl tracking-tighter text-foreground leading-tight md:leading-tight lg:leading-tight">
              Crafting your fantasies <br />
              with a twist of <br/>
              <span className="inline-flex items-center"><AsteriskIcon className="w-8 h-8 md:w-12 md:h-20 text-primary mx-2" /> creativity</span>
            </h1>
          </div>

          <div className="flex flex-col items-center lg:items-start lg:ml-28 gap-8">
            <p className="hero-subtitle text-sm md:text-xl  lg:mt-20 text-muted-foreground max-w-md">
              We are more than just a design studio — we are a creative powerhouse dedicated to transforming ideas into stunning visuals and immersive experiences.
            </p>
            <div className="hero-cta-group">
              <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg px-8 py-6 md:text-lg">
                Start Project
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <Image
            src="https://img.freepik.com/free-photo/group-people-working-out-business-plan-office_1303-15779.jpg"
            alt="Team working together"
            data-ai-hint="teamwork office"
            width={600}
            height={400}
            className="rounded-2xl shadow-2xl w-full h-auto lg:h-[10cm] object-cover aspect-[2/1]"
          />
        </div>
      </div>
    </section>
  )
}
