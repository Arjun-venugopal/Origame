
"use client"

import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-20 md:py-32 bg-background">
          <div className="container">
            <div className="text-left max-w-4xl mx-auto">
              <p className="section-title text-sm text-muted-foreground mb-4">/ About</p>
              <h2 className="section-title text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                Our technology analyzes subtle facial cues, emotional patterns, and visual energy signatures from your photo to generate a personalized aura reading just for you.
              </h2>
              <p className="section-content mt-6 text-muted-foreground max-w-3xl">
                Think of it as a mirror for your inner world—revealing the colors, moods, and energy you project into the universe. Whether you're here for self-discovery, spiritual curiosity, or just for fun, our mission is simple: to help you see yourself in a whole new light.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Rose Glow */}
              <div className="section-content relative rounded-lg overflow-hidden h-96 text-white p-6 flex flex-col justify-between">
                <Image
                    src="https://placehold.co/600x800.png"
                    alt="Rose Glow"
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
                    src="https://placehold.co/600x800.png"
                    alt="Indigo Insight"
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
              <div className="section-content relative rounded-lg overflow-hidden h-96 bg-black text-white p-6 flex flex-col justify-center items-center text-center">
                 <div className="space-y-4">
                    <h3 className="font-semibold text-lg">What energy are you radiating today?</h3>
                    <Button variant="secondary" className="bg-white text-black hover:bg-white/90">
                        <Upload className="mr-2" /> Upload photo
                    </Button>
                 </div>
              </div>

            </div>
          </div>
        </section>
    )
}
