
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
        <section id="features" className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Core Features</h2>
              <p className="section-content mt-4 text-muted-foreground">Everything you need to build an award-winning digital presence.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="section-content bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                       <feature.icon className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-xs">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
    )
}
