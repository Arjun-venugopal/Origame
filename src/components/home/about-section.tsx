
"use client"

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="section-title text-3xl md:text-5xl font-bold tracking-tight">Folding Vision into Reality</h2>
                <p className="section-content mt-6 text-muted-foreground leading-relaxed">We believe that great design is like origami. It starts with a simple sheet of potential, and with precision, creativity, and care, it's folded into something beautiful, functional, and inspiring. Our mission is to apply this philosophy to the digital world, creating web experiences that are not only visually stunning but also intuitive and effective.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                <Card className="section-content relative group overflow-hidden rounded-2xl">
                    <Image src="https://images.unsplash.com/photo-1604328698692-f76ea9498e7b?q=80&w=2070&auto=format&fit=crop" alt="Creative Potential" data-ai-hint="abstract art" width={300} height={400} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <CardContent className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                        <h3 className="text-xl font-bold text-white">Potential</h3>
                        <p className="text-white/80 mt-1 text-sm">Every project starts as a blank canvas, full of opportunities waiting to be explored.</p>
                    </CardContent>
                </Card>
                 <Card className="section-content relative group overflow-hidden rounded-2xl">
                    <Image src="https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=1974&auto=format&fit=crop" alt="Design Process" data-ai-hint="design process" width={300} height={400} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <CardContent className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                        <h3 className="text-xl font-bold text-white">Precision</h3>
                        <p className="text-white/80 mt-1 text-sm">We meticulously craft each element to ensure a flawless and impactful result.</p>
                    </CardContent>
                </Card>
                 <Card className="section-content bg-foreground text-background rounded-2xl flex flex-col items-center justify-center p-6 text-center min-h-[250px]">
                    <h3 className="text-xl font-bold">What's Your Vision?</h3>
                    <p className="mt-2 mb-4 text-sm">Let us help you bring your ideas to life.</p>
                    <Button variant="secondary" className="bg-background text-foreground hover:bg-background/90">Get in Touch</Button>
                </Card>
            </div>
          </div>
        </section>
    )
}
