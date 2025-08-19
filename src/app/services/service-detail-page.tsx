
"use client"

import * as React from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  MoveRight, 
  Milestone,
  Megaphone,
  Gem,
  WholeWord,
  PencilRuler,
  BarChart,
  Target,
  Users,
  Mail,
  Palette,
  BotMessageSquare,
  BrainCircuit,
  Code,
  Zap,
  ShieldCheck,
  ShoppingCart,
  LucideIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSection, itemVariants } from '@/components/home-page';

type IconName = 'Megaphone' | 'Gem' | 'WholeWord' | 'PencilRuler' | 'BarChart' | 'Target' | 'Users' | 'Mail' | 'Palette' | 'BotMessageSquare' | 'BrainCircuit' | 'Code' | 'Zap' | 'ShieldCheck' | 'ShoppingCart';

const iconComponents: Record<IconName, LucideIcon> = {
  Megaphone,
  Gem,
  WholeWord,
  PencilRuler,
  BarChart,
  Target,
  Users,
  Mail,
  Palette,
  BotMessageSquare,
  BrainCircuit,
  Code,
  Zap,
  ShieldCheck,
  ShoppingCart,
};

interface Feature {
    title: string;
    description: string;
    icon: IconName;
}

interface ProcessStep {
    step: number;
    title: string;
    description: string;
}

interface CTA {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    backgroundImage: string;
}

interface Service {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    imageHint: string;
    features: Feature[];
    process: ProcessStep[];
    cta: CTA;
}

interface ServiceDetailPageProps {
    service: Service;
}


export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const { title, subtitle, description, image, imageHint, features, process, cta } = service;
  
  const heroRef = React.useRef(null);
  const processRef = React.useRef(null);
  
  const { scrollYProgress: heroScrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: processScrollYProgress } = useScroll({
    target: processRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(processScrollYProgress, [0.1, 0.8], [0, 1]);
  const imageY = useTransform(heroScrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <AnimatedSection ref={heroRef} className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background isolate">
            <motion.div
              className="absolute inset-0 -z-10 h-full w-full"
              style={{ y: imageY }}
            >
              <Image
                src={image}
                alt={title}
                data-ai-hint={imageHint}
                fill
                className="object-cover object-center"
                priority
              />
            </motion.div>

            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
            
            <div className="container relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                  <motion.div variants={itemVariants} className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm mb-4">
                  {subtitle}
                  </motion.div>
                  <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground from-50% to-foreground/70">
                  {title}
                  </motion.h1>
                  <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                  {description}
                  </motion.p>
                  <motion.div variants={itemVariants} className="mt-8 flex gap-4 justify-center">
                    <Button asChild size="lg" className="rounded-full shadow-lg group">
                      <Link href="/contact">
                        Get Started <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </motion.div>
              </div>
            </div>
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection className="py-20 md:py-32 bg-secondary">
            <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => {
                const Icon = iconComponents[feature.icon];
                return (
                    <motion.div variants={itemVariants} key={index}>
                    <Card className="bg-background border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl text-center h-full">
                        <CardHeader className="items-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                            {Icon && <Icon className="w-8 h-8" />}
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                    </motion.div>
                );
                })}
            </div>
            </div>
        </AnimatedSection>
        
        {/* Process Section */}
        <AnimatedSection ref={processRef} className="py-20 md:py-32">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">Our Proven Process</motion.h2>
              <motion.p variants={itemVariants} className="mt-4 text-muted-foreground">We follow a structured, collaborative process to ensure exceptional results every time, turning complexity into clarity and vision into reality.</motion.p>
            </div>

            <div className="mt-20 max-w-3xl mx-auto">
              <div className="relative">
                {/* The Path */}
                <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 -translate-x-1/2">
                  <div className="absolute h-full w-full bg-border/50"></div>
                  <motion.div
                    className="absolute h-full w-full bg-primary origin-top"
                    style={{ scaleY: pathLength, boxShadow: '0 0 10px hsl(var(--primary))' }}
                  />
                </div>

                <div className="space-y-12 relative">
                  {process.map((step, index) => (
                    <motion.div
                      key={step.step}
                      className="flex items-start gap-6 md:gap-8"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      {/* Milestone */}
                       <div className="relative z-10 flex-shrink-0">
                         <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center font-bold text-primary text-sm md:text-base">
                           {step.step}
                         </div>
                       </div>
                      {/* Card */}
                      <ProcessCard step={step} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        
        {/* CTA Section */}
        <AnimatedSection className="py-20 md:py-32">
            <div className="container">
            <div className="relative rounded-lg shadow-2xl overflow-hidden text-center text-primary-foreground">
                <Image
                src={cta.backgroundImage}
                alt="Abstract background"
                fill
                className="inset-0 object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-20 p-8 sm:p-12">
                <motion.div variants={itemVariants}>
                    <Milestone className="w-12 h-12 mx-auto mb-4 text-primary-foreground/80" />
                    <h2 className="text-2xl sm:text-3xl font-bold">{cta.title}</h2>
                    <p className="mt-4 max-w-2xl mx-auto">
                    {cta.description}
                    </p>
                    <Link href={cta.buttonLink}>
                    <Button
                        variant="secondary"
                        size="lg"
                        className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    >
                        {cta.buttonText} <MoveRight className="ml-2" />
                    </Button>
                    </Link>
                </motion.div>
                </div>
            </div>
            </div>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}

function ProcessCard({ step }: { step: ProcessStep }) {
  return (
    <Card className="w-full bg-background/80 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <CardHeader>
        <CardTitle>{step.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{step.description}</p>
      </CardContent>
    </Card>
  )
}
