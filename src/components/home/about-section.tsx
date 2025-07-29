"use client"

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="section-content">
                <Image src="https://placehold.co/600x600.png" alt="Abstract Origami Art" data-ai-hint="origami paper" width={600} height={600} className="rounded-lg shadow-2xl w-full h-auto" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Folding Vision into Reality</h2>
                <p className="section-content mt-6 text-muted-foreground leading-relaxed">We believe that great design is like origami. It starts with a simple sheet of potential, and with precision, creativity, and care, it's folded into something beautiful, functional, and inspiring. Our mission is to apply this philosophy to the digital world, creating web experiences that are not only visually stunning but also intuitive and effective.</p>
                <Button variant="outline" className="section-content mt-8">Learn More</Button>
              </div>
            </div>
          </div>
        </section>
    )
}
