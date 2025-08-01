
"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProcessSection() {
    const processSteps = [
        { number: "1", title: "Discovery & Strategy", description: "We begin by learning about your brand, goals, and audience through research and strategy sessions." },
        { number: "2", title: "Concept & Design", description: "Our team brainstorms and develops unique visual concepts that align with your brand identity." },
        { number: "3", title: "Development & Execution", description: "Once the concept is approved, we bring the design to life with modern precision and creativity." },
      ];
    return (
        <section id="process" className="animated-section py-20 md:py-32">
          <div className="container relative">
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden">
              <div className="absolute -top-16 -left-16 w-32 h-32 md:w-48 md:h-48 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-24 -right-16 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                    Bigger, <span className="font-light">Bolder</span> and Better
                  </h2>
                  <div className="flex justify-center my-6">
                    <div className="w-24 h-px bg-primary-foreground/50"></div>
                  </div>
                  <p className="section-content mt-4 text-primary-foreground/80">
                    We create bold solutions that elevate your brand through impactful storytelling, dynamic design, cutting-edge technology, and strategic insights, captivating your audience.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-12 md:mt-16">
                  {processSteps.map((step) => (
                    <Card key={step.number} className="section-content bg-background/90 backdrop-blur-sm text-foreground shadow-lg rounded-2xl">
                      <CardHeader className="flex flex-row items-center gap-4 p-4 sm:p-6">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-lg">
                          {step.number}
                        </div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 sm:p-6 pt-0">
                        <p className="text-muted-foreground text-sm">{step.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
    )
}
