
"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Layers, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';
import { itemVariants } from '../home-page';

export default function FeaturesSection() {
  const features = [
    { icon: PenTool, title: "Discovery & Strategy", description: "We begin by learning about your brand, goals, and audience through research and strategy sessions." },
    { icon: Layers, title: "Concept & Design", description: "Our team brainstorms and develops unique visual concepts that align with your brand identity." },
    { icon: Code, title: "Development & Execution", description: "Once the concept is approved, we bring the design to life with modern precision and creativity." },
  ];

  return (
    <section id="features" className="py-20 md:py-34">
      <div className="container relative">
        <motion.div variants={itemVariants} className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute -top-16 -left-16 w-32 h-32 md:w-48 md:h-48 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-24 -right-16 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full"></div>
          <div className="text-left max-w-auto mx-auto">
            <h2 className="text-white text-3xl sm:text-4xl lg:text-6xl tracking-tight">
              Bigger, <span className="font-bold text-4xl sm:text-5xl lg:text-8xl">Bolder</span> and Better
            </h2>
            <div className="flex  my-6">
              <div className="w-[22cm] h-px bg-primary-foreground/50"></div>
            </div>
            <p className="mt-4 text-primary-foreground/80">
              We create bold solutions that elevate your brand through impactful storytelling, dynamic design, cutting-edge technology, and strategic insights, captivating your audience.
            </p> 
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
                <Card className="bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform rounded-2xl h-full">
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
