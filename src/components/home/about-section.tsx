
"use client"

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-10 md:py-9 bg-background">
          <div className="container"> 
            <p className="section-title text-center md:text-left mb-2 md:mb-0 text-sm text-muted-foreground ">Origame</p>
            <div className="text-center md:text-left lg:ml-[10cm] xl:ml-[16cm] mx-auto">
              <h2 className="section-title text-3xl md:text-4xl  xl:text-5xl font-bold tracking-tight leading-tight">
                   Folding Vision into Reality.
              </h2>
              <p className="section-content mt-6 md:text-[.5cm] text-muted-foreground max-w-3xl">
                    We believe that great design is like origami. It starts with a simple sheet of potential—blank, unassuming, and full of promise. With precision, creativity, and care, that sheet is folded, layer by layer, into something beautiful, functional, and inspiring. At the heart of this process is intention: every crease, every angle, every detail is purposeful.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 w-full md:grid-cols-3 gap-10">
              
              {/* Card 1: Rose Glow */}
              <div className="section-content relative rounded-lg overflow-hidden h-[5cm] md:h-96 text-white p-6 flex flex-col justify-between">
                <Image
                    src="https://images.unsplash.com/photo-1753496295008-3fa48ff500fc?q=80&w=1174.jpg"
                    alt="Abstract pink aura"
                    data-ai-hint="pink aura"
                    layout="fill"
                    objectFit="cover"
                    className="z-0"
                />
                <div className="relative z-10">
                  <h3 className="font-semibold text-lg">Rose Glow</h3>
                </div>
                <div className="relative z-10">
                  <p className="text-sm">Rose Glow aura indicate emotional healing, especially from past trauma or heartbreak.</p>
                </div>
              </div>

              {/* Card 2: Indigo Insight */}
              <div className="section-content relative rounded-lg overflow-hidden h-[5cm] md:h-96 text-white p-6 flex flex-col justify-between">
                <Image
                    src="https://images.unsplash.com/photo-1753496295008-3fa48ff500fc?q=80&w=1174.jpg"
                    alt="Abstract blue and orange aura"
                    data-ai-hint="blue orange aura"
                    layout="fill"
                    objectFit="cover"
                    className="z-0"
                />
                <div className="relative z-10">
                  <h3 className="font-semibold text-lg">Indigo Insight</h3>
                </div>
                <div className="relative z-10">
                  <p className="text-sm">People with indigo auras are often highly perceptive, able to pick up on unseen energies, emotions, or future possibilities.</p>
                </div>
              </div>

              {/* Card 3: Upload */}
              <div className="section-content relative rounded-lg overflow-hidden h-[5cm] md:h-96 bg-black text-white p-6 flex flex-col justify-center ">
                 <div className="space-y-4 relative md:mt-[6cm]  ">
                    <h3 className="font-semibold text-lg">Interested in working together?</h3>
                    <Button variant="secondary" className="bg-white text-black hover:bg-white/90">
                        Get in touch
                    </Button>
                 </div>
              </div>
            </div>
          </div>
        </section>
    )
}
