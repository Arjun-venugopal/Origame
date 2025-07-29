"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { OrigameIcon } from '@/components/icons';
import { ArrowRight, Code, Layers, Smartphone, PenTool, Palette, Terminal, Megaphone, Sparkles } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-subtitle', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.hero-cta', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-bg-shape', { opacity: 0, scale: 0.8, rotate: -20 }, { opacity: 1, scale: 1, rotate: 0, duration: 2, ease: 'power3.out', delay: 0.5 });
      
      gsap.to('.hero-bg-shape', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
      sections.forEach((section) => {
        const title = section.querySelector('.section-title');
        const content = section.querySelectorAll('.section-content');
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        });

        if (title) tl.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        if (content.length > 0) tl.fromTo(content, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }, '-=0.5');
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
    { number: "01", title: "Discover", description: "We start by understanding your vision and goals." },
    { number: "02", title: "Design", description: "We craft a beautiful and intuitive user interface." },
    { number: "03", title: "Develop", description: "Our team brings the designs to life with clean code." },
    { number: "04", title: "Deploy", description: "We launch your project for the world to see." },
  ];

  const services = [
    { icon: Palette, title: 'UI/UX Design', description: 'Crafting intuitive and beautiful user interfaces that captivate and engage.', className: 'lg:col-span-2' },
    { icon: Terminal, title: 'Web Development', description: 'Building responsive and high-performance websites with modern technologies.' },
    { icon: Megaphone, title: 'Digital Marketing', description: 'Driving growth and engagement for your brand across all digital channels.' },
    { icon: Sparkles, title: 'Branding & Identity', description: 'Creating a unique and memorable brand story that resonates with your audience.', className: 'lg:col-span-3' }
  ];

  return (
    <div ref={mainRef} className="bg-background">
      <Header />
      <main>
        <section id="home" className="hero-section relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary to-background">
          <OrigameIcon className="hero-bg-shape absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] text-primary/5 opacity-50 blur-3xl" />
          <div className="container z-10 text-center px-4">
            <h1 className="hero-title text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Origame Reimagined</h1>
            <p className="hero-subtitle mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">Crafting Digital Experiences with Precision and Flair.</p>
            <div className="hero-cta mt-8">
              <Button size="lg" className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">Explore Our Work <ArrowRight className="ml-2" /></Button>
            </div>
          </div>
        </section>

        <section id="about" className="animated-section py-20 md:py-32">
          <div className="container px-4">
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

        <section id="features" className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Core Features</h2>
              <p className="section-content mt-4 text-muted-foreground">Everything you need to build an award-winning digital presence.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="section-content bg-background/50 border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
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
          <div className="container px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Our Process</h2>
              <p className="section-content mt-4 text-muted-foreground">A streamlined approach to deliver exceptional results, every time.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {processSteps.map((step) => (
                <div key={step.number} className="section-content relative">
                   <div className="flex items-center gap-4">
                    <div className="text-5xl font-bold text-primary/20">{step.number}</div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-muted-foreground text-sm pl-16">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <section id="services" className="animated-section py-20 md:py-32 bg-secondary">
          <div className="container px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="section-title text-3xl md:text-4xl font-bold tracking-tight">Our Services</h2>
              <p className="section-content mt-4 text-muted-foreground">From concept to launch, we offer a complete suite of services.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {services.map((service, index) => (
                <Card key={index} className={`section-content bg-background/50 border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col ${service.className || ''}`}>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="animated-section py-20 md:py-32">
          <div className="container px-4">
            <div className="bg-gradient-to-r from-primary to-accent rounded-lg shadow-2xl p-12 text-center">
              <h2 className="section-title text-3xl font-bold text-primary-foreground">Ready to Fold Your Ideas into Reality?</h2>
              <p className="section-content mt-4 text-primary-foreground/80 max-w-2xl mx-auto">Let's create something extraordinary together. Contact us to get started on your next project.</p>
              <Button variant="secondary" size="lg" className="section-content mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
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

    