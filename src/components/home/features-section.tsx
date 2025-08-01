
"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Layers, Smartphone, PenTool } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    { icon: PenTool, title: "Pixel-Perfect Design", description: "Faithfully rendered UI with a focus on structural accuracy and aesthetic appeal." },
    { icon: Smartphone, title: "Responsive Layout", description: "Optimal viewing experience across desktops, tablets, and mobile phones." },
    { icon: Layers, title: "Engaging Animations", description: "Smooth, engaging GSAP animations that highlight key content and improve UX." },
    { icon: Code, title: "Clean & Modern Code", description: "Built with Next.js and TypeScript for a high-performance, scalable foundation." },
  ];
  return (
    <section id="features" className="animated-section py-20 md:py-32">
      <div className="container relative">
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute -top-16 -left-16 w-32 h-32 md:w-48 md:h-48 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-24 -right-16 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full"></div>
          <div className="text-left max-w-auto mx-auto">
            <h2 className="section-title text-white text-3xl sm:text-4xl lg:text-8xl tracking-tight">
              Bigger, <span className="font-bold">Bolder</span> and Better
            </h2>
            <div className="flex  my-6">
              <div className="w-[30cm] h-px bg-primary-foreground/50"></div>
            </div>
            <p className="section-content mt-4 text-primary-foreground/80">
              We create bold solutions that elevate your brand through impactful storytelling, dynamic design, cutting-edge technology, and strategic insights, captivating your audience.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {features.map((feature, index) => (
              <Card key={index} className="section-content bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
