
"use client"

import * as React from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Check, 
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
    children: React.ReactNode;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'power3.out',
      staggerChildren: 0.2,
    },
  },
};

export default function ServiceDetailPage({ service, children }: ServiceDetailPageProps) {
  const { title, subtitle, description, image, imageHint, features, process, cta } = service;

  return (
    <div className="bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <AnimatedSection className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background isolate">
            <Image
            src={image}
            alt={title}
            data-ai-hint={imageHint}
            fill
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/90 to-background"></div>
            <div className="container relative z-10">
            <div className="text-center max-w-4xl mx-auto">
                <motion.div variants={itemVariants} className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold text-sm mb-4">
                {subtitle}
                </motion.div>
                <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                {title}
                </motion.h1>
                <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                {description}
                </motion.p>
                <motion.div variants={itemVariants} className="mt-8 flex gap-4 justify-center">
                <Link href="/contact">
                    <Button size="lg" className="rounded-full shadow-lg">Get Started <ArrowRight className="ml-2" /></Button>
                </Link>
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
        <AnimatedSection className="py-20 md:py-32">
            <div className="container">
            <div className="text-center max-w-2xl mx-auto">
                <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">Our Proven Process</motion.h2>
                <motion.p variants={itemVariants} className="mt-4 text-muted-foreground">We follow a structured, collaborative process to ensure exceptional results every time.</motion.p>
            </div>

            <div className="relative mt-16">
                <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-border hidden md:block"></div>
                {process.map((item, index) => (
                <motion.div variants={itemVariants} key={item.step} className={`relative flex items-center justify-between md:justify-normal md:w-1/2 ${index % 2 === 0 ? 'md:left-0 md:pr-8 md:text-right' : 'md:left-1/2 md:pl-8'}`}>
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
                </motion.div>
                ))}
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
