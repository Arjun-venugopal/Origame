"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ArrowRight, ArrowUpRight, Code, Layers, Smartphone, PenTool } from 'lucide-react';
import { OrigameIcon, AsteriskIcon, AwardIcon } from '@/components/icons';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section animations
      gsap.fromTo('.hero-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-subtitle', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.hero-cta-group', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-image-main', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out', delay: 0.8 });
      gsap.fromTo('.hero-image-secondary', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1.2 });
      gsap.fromTo('.hero-arrow-button', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)', delay: 1.4 });

      // Generic section animations
      const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
      sections.forEach((section) => {
        const title = section.querySelector('.section-title');
        const content = section.querySelectorAll('.section-content');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        });

        if (title) {
          tl.fromTo(title, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        }
        
        if (content.length > 0) {
          tl.fromTo(content, 
            { opacity: 0, y: 40 }, 
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }, 
            title ? '-=0.6' : '0'
          );
        }
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: PenTool, title: "Pixel-Perfect Design", description: "Faithfully rendered UI with a focus on structural accuracy and aesthetic appeal." },
    { icon: Smartphone, title: "Responsive Layout", description: "Optimal viewing experience across desktops, tablets, and mobile phones." },
    { icon: Layers, title: "Engaging Animations", description: "Smooth, engaging GSAP animations that highlight key content and improve UX." },
    { icon: Code, title: "Clean & Modern Code", description: "Built with Next.js and TypeScript for a high-performance, scalable foundation." },
  ];

  const processSteps = [
    { number: "1", title: "Discovery & Strategy", description: "We begin by learning about your brand, goals, and audience through research and strategy sessions." },
    { number: "2", title: "Concept & Design", description: "Our team brainstorms and develops unique visual concepts that align with your brand identity." },
    { number: "3", title: "Development & Execution", description: "Once the concept is approved, we bring the design to life with modern precision and creativity." },
  ];
  
    const services = [
    {
      title: 'UX/UI Design & Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'design laptop',
    },
    {
      title: 'Web Development',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'coding screen',
    },
    {
      title: 'Digital Marketing',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'marketing chart',
    },
    {
      title: 'Branding & Identity',
      description: 'We specialize in user-centered UX/UI design and development to create intuitive, engaging.',
      image: 'https://placehold.co/400x400.png',
      imageHint: 'brand moodboard',
    },
  ];

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer a wide range of services including website development, social media promotion and management, and creative design. You can find more details on our services page."
    },
    {
      question: "How long does a project typically take?",
      answer: "The timeline for each project varies depending on its scope and complexity. We work closely with you to establish a clear timeline during the discovery phase."
    },
    {
      question: "What is your design process?",
      answer: "Our design process is collaborative and iterative. We start with discovery and strategy, move to concept and design, and finish with development and execution, ensuring your vision is realized."
    },
    {
      question: "How much does it cost to work with you?",
      answer: "Project costs depend on the specific services required. We provide a detailed proposal after our initial consultation to give you a clear understanding of the investment."
    }
  ];

  return (
    <div ref={mainRef} className="bg-background">
      <Header />
      <main>
        <section id="home" className="hero-section relative pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-xl">
                 <h1 className="hero-title text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                  Elevate Your <br/>
                  Home with Elegant, <br/>
                  <span className="relative">
                    Personalized
                    <span className="absolute -top-4 -right-8 w-12 h-12 bg-accent/20 rounded-full -z-10"></span>
                  </span>
                   Interior Design
                </h1>
                <p className="hero-subtitle mt-6 text-muted-foreground">
                  Transform your space with custom interiors that blend sophistication, comfort, and style. Designed for modern living, curated for timeless appeal.
                </p>
                <div className="hero-cta-group mt-8 flex items-center gap-6">
                  <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg px-8">
                    Get Started Today
                  </Button>
                  <div className="flex items-center gap-2">
                     <AwardIcon className="w-16 h-16 text-muted-foreground/50" />
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="hero-image-main aspect-[4/4] relative">
                  <Image src="https://placehold.co/600x600.png" alt="Modern living room" data-ai-hint="modern living room" layout="fill" className="rounded-3xl object-cover shadow-2xl" />
                </div>
                <div className="hero-image-secondary absolute -top-8 -left-8 w-40 h-28 bg-background p-2 rounded-2xl shadow-xl">
                   <Image src="https://placehold.co/200x150.png" alt="Interior design detail" data-ai-hint="interior design detail" width={200} height={150} className="rounded-xl object-cover w-full h-full" />
                </div>
                <div className="hero-arrow-button absolute -bottom-8 -right-8">
                  <Button size="icon" className="w-20 h-20 bg-accent text-accent-foreground rounded-full shadow-lg hover:bg-accent/90">
                    <ArrowUpRight className="w-8 h-8"/>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="section-content">
                <Image src="https://placehold.co/600x600.png" alt="Abstract Origami Art" data-ai-hint="origami paper" width={600} height={600} className="rounded-lg shadow-2xl" />
              </div>
              <div >
                <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Folding Vision into Reality</h2>
                <p className="section-content mt-6 text-muted-foreground leading-relaxed">We believe that great design is like origami. It starts with a simple sheet of potential, and with precision, creativity, and care, it's folded into something beautiful, functional, and inspiring. Our mission is to apply this philosophy to the digital world, creating web experiences that are not only visually stunning but also intuitive and effective.</p>
                <Button variant="outline" className="section-content mt-8">Learn More</Button>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="animated-section py-20 md:py-32">
            <div className="container">
                <div className="mb-12 text-center">
                  <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">What We Do</h2>
                  <p className="section-content mt-4 text-muted-foreground">We offer a complete range of services to help you achieve your goals.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {services.map((service, index) => (
                    <Card key={index} className="section-content bg-card border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 rounded-2xl overflow-hidden">
                      <CardContent className="p-6 grid md:grid-cols-2 gap-6 items-center">
                        <div className="flex flex-col gap-4 justify-between h-full">
                          <div>
                            <div className="mb-4">
                              <OrigameIcon className="w-8 h-8 text-foreground" />
                            </div>
                            <h3 className="font-bold text-xl mb-2">{service.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                          </div>
                          <Button variant="outline" size="icon" className="rounded-full w-10 h-10">
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-center">
                           <Image src={service.image} alt={service.title} data-ai-hint={service.imageHint} width={200} height={200} className="rounded-lg object-cover aspect-square" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
        </section>

        <section id="features" className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Core Features</h2>
              <p className="section-content mt-4 text-muted-foreground">Everything you need to build an award-winning digital presence.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="section-content bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                       <feature.icon className="w-6 h-6" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="animated-section py-20 md:py-32">
          <div className="container relative">
            <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 relative overflow-hidden">
              <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-24 -right-16 w-64 h-64 bg-white/10 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="section-title text-4xl md:text-5xl font-bold tracking-tight">
                    Bigger, <span className="font-light">Bolder</span> and Better
                  </h2>
                  <div className="flex justify-center my-6">
                    <div className="w-24 h-px bg-primary-foreground/50"></div>
                  </div>
                  <p className="section-content mt-4 text-primary-foreground/80">
                    We create bold solutions that elevate your brand through impactful storytelling, dynamic design, cutting-edge technology, and strategic insights, captivating your audience.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 mt-16">
                  {processSteps.map((step) => (
                    <Card key={step.number} className="section-content bg-background/90 backdrop-blur-sm text-foreground shadow-lg rounded-2xl">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                          {step.number}
                        </div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm">{step.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="animated-section py-20 md:py-32 bg-secondary">
            <div className="container">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-1">
                        <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Frequently Asked Questions</h2>
                        <p className="section-content mt-4 text-muted-foreground">Find answers to common questions about our services and process.</p>
                    </div>
                    <div className="md:col-span-2">
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {faqs.map((faq, index) => (
                                <AccordionItem key={index} value={`item-${index + 1}`} className="section-content bg-background border-border/50 rounded-xl px-6 transition-all hover:border-primary/50">
                                    <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground pt-2 pb-4">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
        
        <section id="contact" className="animated-section py-20 md:py-32">
          <div className="container">
            <div className="bg-foreground rounded-lg shadow-2xl p-12 text-center">
              <h2 className="section-title text-3xl font-bold text-background">Ready to Fold Your Ideas into Reality?</h2>
              <p className="section-content mt-4 text-background/80 max-w-2xl mx-auto">Let's create something extraordinary together. Contact us to get started on your next project.</p>
              <Button variant="secondary" size="lg" className="section-content mt-8 bg-background text-foreground hover:bg-background/90">
                Get in Touch <ArrowRight className="ml-2"/>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
