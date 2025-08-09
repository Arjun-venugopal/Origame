
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Check, MoveRight, Gem, PencilRuler, WholeWord, Megaphone, Milestone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brandingService = {
  title: 'Branding & Identity',
  subtitle: 'Crafting Brands That Tell a Story',
  description: 'Your brand is more than a logo—it’s an experience. We specialize in creating powerful, cohesive brand identities that resonate with your audience and build lasting loyalty. From a memorable name to a complete visual system, we define the essence of your brand and bring it to life.',
  image: 'https://img.freepik.com/free-vector/branding-concept-illustration_114360-1282.jpg',
  imageHint: 'Professional branding and identity design process',
  
  features: [
    {
      title: 'Brand Strategy & Positioning',
      description: 'In-depth market analysis to define your unique value proposition and brand essence.',
      icon: Megaphone
    },
    {
      title: 'Logo & Visual Identity Design',
      description: 'Creating a timeless logo and a comprehensive visual system that stands out.',
       icon: Gem
    },
    {
      title: 'Brand Voice & Messaging',
      description: 'Developing a consistent tone and compelling narrative that connects with your customers.',
       icon: WholeWord
    },
    {
      title: 'Complete Brand Guidelines',
      description: 'A detailed brand book to ensure consistency across all marketing channels.',
      icon: PencilRuler
    },
  ],

  process: [
    {
      step: 1,
      title: 'Immersion & Discovery',
      description: 'We dive deep into your world—your vision, market, and audience.'
    },
    {
      step: 2,
      title: 'Strategy & Naming',
      description: 'Defining the core strategy and crafting the perfect name for your brand.'
    },
    {
      step: 3,
      title: 'Visual Identity Creation',
      description: 'Designing the logo, color palette, typography, and overall visual language.'
    },
    {
      step: 4,
      title: 'Messaging & Storytelling',
      description: 'Crafting the brand voice, tagline, and core messaging pillars.'
    },
    {
      step: 5,
      title: 'Guideline & Asset Delivery',
      description: 'Delivering a comprehensive brand book and all necessary assets.'
    }
  ],

  stats: {
    brandsLaunched: '150+',
    clientSatisfaction: '99%',
    marketGrowth: '40%',
    yearsOfExperience: '12+'
  }
};


export default function BrandingIdentityPageComponent() {
    const mainRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
        const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
        
        sections.forEach((section) => {
            const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse',
            }
            });

            tl.fromTo(section, 
            { opacity: 0, y: 50 }, 
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
            );
        });
        }, mainRef);

        return () => ctx.revert();
    }, []);

  return (
    <main ref={mainRef}>
        {/* Hero Section */}
        <section className="animated-section relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background">
            <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
            </div>
            <div className="container relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm mb-4">
                        Lasting Impressions
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                        {brandingService.title}
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        {brandingService.description}
                    </p>
                    <div className="mt-8 flex gap-4 justify-center">
                        <Link href="/contact">
                            <Button size="lg" className="rounded-full shadow-lg">Build My Brand <ArrowRight className="ml-2" /></Button>
                        </Link>
                        <Link href="/#services">
                            <Button size="lg" variant="outline" className="rounded-full">Explore Services</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section className="animated-section py-20 md:py-32 bg-secondary">
            <div className="container">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {brandingService.features.map((feature, index) => (
                        <Card key={index} className="bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl text-center">
                            <CardHeader className="items-center">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        {/* Process Section */}
        <section className="animated-section py-20 md:py-32">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Brand-Building Blueprint</h2>
                    <p className="mt-4 text-muted-foreground">We follow a proven methodology to build brands that are authentic, memorable, and built to last.</p>
                </div>

                <div className="relative mt-16">
                    <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-border hidden md:block"></div>
                    {brandingService.process.map((item, index) => (
                        <div key={item.step} className={`relative flex items-center justify-between md:justify-normal md:w-1/2 ${index % 2 === 0 ? 'md:left-0 md:pr-8 md:text-right' : 'md:left-1/2 md:pl-8'}`}>
                            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-secondary" style={index % 2 === 0 ? { right: '-8px' } : { left: '-8px' }}></div>
                            <div className="w-full md:w-auto mb-8">
                                <Card className="bg-background/80 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 rounded-2xl">
                                    <CardHeader>
                                        <div className="flex items-center gap-4" style={{flexDirection: index % 2 === 0 ? 'row-reverse' : 'row'}}>
                                            <div className="text-primary font-bold text-4xl">0{item.step}</div>
                                            <CardTitle>{item.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{item.description}</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Stats Section */}
        <section className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{brandingService.stats.brandsLaunched}</h3>
                <p className="text-muted-foreground mt-2">Brands Launched</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{brandingService.stats.clientSatisfaction}</h3>
                <p className="text-muted-foreground mt-2">Client Satisfaction</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{brandingService.stats.marketGrowth}</h3>
                <p className="text-muted-foreground mt-2">Avg. Market Growth</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{brandingService.stats.yearsOfExperience}</h3>
                <p className="text-muted-foreground mt-2">Years of Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="bg-gradient-to-r from-primary to-accent rounded-lg shadow-2xl p-8 sm:p-12 text-center text-primary-foreground">
              <Milestone className="w-12 h-12 mx-auto mb-4 text-primary-foreground/80" />
              <h2 className="text-2xl sm:text-3xl font-bold">Ready to Define Your Legacy?</h2>
              <p className="mt-4 max-w-2xl mx-auto">Let's collaborate to build a brand that not only looks good but feels right and performs even better.</p>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Start Your Brand Journey <MoveRight className="ml-2"/>
                </Button>
              </Link>
            </div>
          </div>
        </section>
    </main>
  )
}

    