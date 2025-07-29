
"use client"

import { Button } from '@/components/ui/button';
import { OrigameIcon } from '@/components/icons';
import { Plus } from 'lucide-react';

export default function AboutSection() {
    return (
        <section id="about" className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="grid lg:grid-cols-5 gap-12 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="section-content w-48 h-48 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-8">
                  <OrigameIcon className="w-24 h-24" />
                </div>
                <h3 className="section-content text-xl font-semibold">Origame</h3>
                <p className="section-content text-muted-foreground mt-2">A Digital Product Agency</p>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-3">
                <p className="section-title text-sm font-semibold uppercase tracking-wider text-primary mb-2">About Us</p>
                <h2 className="section-title text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                  Folding Vision into Reality
                </h2>
                <div className="section-content mt-8 grid md:grid-cols-2 gap-8 text-muted-foreground">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Our Philosophy</h4>
                        <p>
                        We believe that great design is like origami. It starts with a simple sheet of potential, and with precision, creativity, and care, it's folded into something beautiful, functional, and inspiring. 
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Our Mission</h4>
                        <p>
                        Our mission is to apply this philosophy to the digital world, creating web experiences that are not only visually stunning but also intuitive and effective.
                        </p>
                    </div>
                </div>
                <div className="section-content mt-8">
                    <Button variant="outline">
                        <Plus className="mr-2" /> More about us
                    </Button>
                </div>
              </div>

            </div>
          </div>
        </section>
    )
}
