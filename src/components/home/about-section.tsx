
"use client"

import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-10 md:py-9 bg-background">
          <div className="container"> 
            <p className="section-title mb-2 text-sm text-muted-foreground ">Origame</p>
            <div className=" text-left md:ml-[20cm]  mx-auto">
              <h2 className="section-title text-3xl md:text-4xl  xl:text-5xl font-bold tracking-tight leading-tight">
                   Folding Vision into Reality.
              </h2>
              <p className="section-content mt-6 text-muted-foreground max-w-3xl">
                    We believe that great design is like origami. It starts with a simple sheet of potential—blank, unassuming, and full of promise. With precision, creativity, and care, that sheet is folded, layer by layer, into something beautiful, functional, and inspiring. At the heart of this process is intention: every crease, every angle, every detail is purposeful.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Rose Glow */}
              <div className="section-content relative rounded-lg overflow-hidden h-[5cm] md:h-96 text-white p-6 flex flex-col justify-between">
                <Image
                    src="https://img.freepik.com/free-photo/vibrant-colors-flow-like-liquid-digital-art-masterpiece_971963-3522.jpg"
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
              <div className="section-content relative rounded-lg overflow-hidden h-96 text-white p-6 flex flex-col justify-between">
                <Image
                    src="https://img.freepik.com/premium-photo/futuristic-wallpaper-abstract-background-with-glowing-lines_919369-1815.jpg"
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
              <div className="section-content relative rounded-lg overflow-hidden h-96 bg-black text-white p-6 flex flex-col justify-center  text-center">
                 <div className="space-y-4">
                    <h3 className="font-semibold text-lg">What energy are you radiating today?</h3>
                    <Button variant="secondary" className="bg-white text-black hover:bg-white/90">
                         <Upload className="mr-2 h-4 w-4" /> Upload Photo
                    </Button>
                 </div>
              </div>

            </div>
          </div>
        </section>
    )
}
