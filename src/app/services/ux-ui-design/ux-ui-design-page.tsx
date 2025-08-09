
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Check, MoveRight, Palette, BrainCircuit, Users, BotMessageSquare, Milestone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const uxUiService = {
  title: 'UX/UI Design Excellence',
  subtitle: 'Crafting Digital Experiences That Convert',
  description: 'Transform your digital presence with our award-winning UX/UI design services. We create stunning, user-centric interfaces that not only captivate your audience but drive meaningful engagement and business results. From initial concept to final implementation, we ensure every pixel serves a purpose.',
  image: 'https://img.freepik.com/free-vector/website-designer-concept-illustration_114360-352.jpg',
  imageHint: 'Professional UX/UI designer working on modern interface designs',
  
  features: [
    {
      title: 'Strategic User Research & Analytics',
      description: 'Deep-dive user interviews, behavior analysis, and market research to understand your audience\'s needs and pain points.',
      icon: Users
    },
    {
      title: 'Interactive Prototyping & Wireframing',
      description: 'High-fidelity prototypes and detailed wireframes that bring your vision to life before development begins.',
       icon: BotMessageSquare
    },
    {
      title: 'Conversion-Focused UI Design',
      description: 'Visually stunning interfaces designed to guide users seamlessly toward your business objectives.',
       icon: Palette
    },
    {
      title: 'Premium User Experience (UX) Architecture',
      description: 'Information architecture and user journeys optimized for engagement, retention, and satisfaction.',
      icon: BrainCircuit
    },
  ],

  process: [
    {
      step: 1,
      title: 'Discovery & Research',
      description: 'Understanding your users, business goals, and competitive landscape.'
    },
    {
      step: 2,
      title: 'Strategy & Planning',
      description: 'Creating user personas, journey maps, and design strategy.'
    },
    {
      step: 3,
      title: 'Design & Prototype',
      description: 'Crafting wireframes, mockups, and interactive prototypes.'
    },
    {
      step: 4,
      title: 'Test & Refine',
      description: 'User testing, feedback incorporation, and design optimization.'
    },
    {
      step: 5,
      title: 'Deliver & Support',
      description: 'Final assets delivery and ongoing design system maintenance.'
    }
  ],

  // stats: {
  //   projectsCompleted: '500+',
  //   clientSatisfaction: '98%',
  //   averageConversionIncrease: '150%',
  //   yearsOfExperience: '8+'
  // }
};


export default function UxUiDesignPageComponent() {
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
        <section className="animated-section relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background isolate">
            <Image
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1364"
              alt="UX UI Design"
              data-ai-hint="ux ui"
              fill
              className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/90 to-background"></div>
            <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
            </div>
            <div className="container relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm mb-4">
                        Award-Winning Design
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                        {uxUiService.title}
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        {uxUiService.description}
                    </p>
                    <div className="mt-8 flex gap-4 justify-center">
                        <Link href="/contact">
                            <Button size="lg" className="rounded-full shadow-lg">Start a Project <ArrowRight className="ml-2" /></Button>
                        </Link>
                        <Link href="/#services">
                            <Button size="lg" variant="outline" className="rounded-full">View Our Work</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section className="animated-section py-20 md:py-32 bg-secondary">
            <div className="container">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {uxUiService.features.map((feature, index) => (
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
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Proven Design Process</h2>
                    <p className="mt-4 text-muted-foreground">We follow a structured, collaborative process to ensure exceptional results every time.</p>
                </div>

                <div className="relative mt-16">
                    <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-border hidden md:block"></div>
                    {uxUiService.process.map((item, index) => (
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
        {/* <section className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{uxUiService.stats.projectsCompleted}</h3>
                <p className="text-muted-foreground mt-2">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{uxUiService.stats.clientSatisfaction}</h3>
                <p className="text-muted-foreground mt-2">Client Satisfaction</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{uxUiService.stats.averageConversionIncrease}</h3>
                <p className="text-muted-foreground mt-2">Avg. Conversion Increase</p>
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-primary">{uxUiService.stats.yearsOfExperience}</h3>
                <p className="text-muted-foreground mt-2">Years of Experience</p>
              </div>
            </div>
          </div>
        </section> */}

        {/* CTA Section */}
        <section className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="bg-gradient-to-r from-primary to-accent rounded-lg shadow-2xl p-8 sm:p-12 text-center text-primary-foreground">
              <Milestone className="w-12 h-12 mx-auto mb-4 text-primary-foreground/80" />
              <h2 className="text-2xl sm:text-3xl font-bold">Ready to Elevate Your Digital Experience?</h2>
              <p className="mt-4 max-w-2xl mx-auto">Let's discuss how our UX/UI design expertise can transform your vision into a product that users love.</p>
              <Link href="/contact">
                <Button variant="secondary" size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Let's Create Together <MoveRight className="ml-2"/>
                </Button>
              </Link>
            </div>
          </div>
        </section>
    </main>
  )
}
