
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
  LucideIcon,
  Briefcase,
  PenTool,
  Search
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSection, itemVariants } from '@/components/home-page';

type IconName = 'Megaphone' | 'Gem' | 'WholeWord' | 'PencilRuler' | 'BarChart' | 'Target' | 'Users' | 'Mail' | 'Palette' | 'BotMessageSquare' | 'BrainCircuit' | 'Code' | 'Zap' | 'ShieldCheck' | 'ShoppingCart' | 'Briefcase' | 'PenTool' | 'Search' | 'Milestone';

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
  Briefcase,
  PenTool,
  Search,
  Milestone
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
  title:string;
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

  const serviceFeatures = [
    { icon: Briefcase, text: 'Development' },
    { icon: PenTool, text: 'Design' },
    { icon: Search, text: 'Marketing' },
  ];

  return (
    <div className="bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <AnimatedSection ref={heroRef} className="pt-32 pb-20 md:pt-40 md:pb-24">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col justify-between h-full">
                <motion.div variants={itemVariants} className="text-left">
                  <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
                    {title}
                  </h1>
                  <p className="mt-6 text-lg text-muted-foreground max-w-lg">
                    {description}
                  </p>
                  <div className="mt-8 flex gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-foreground  border-border backdrop-blur-lg shadow-md  text-background hover:bg-foreground/80 px-8 py-2"
                    >
                      <Link href="/contact">Get in Touch</Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full border border-border backdrop-blur-md bg-background/30 hover:bg-primary/80 px-8 py-2 shadow-md transition-all"
                    >
                      <Link href="/#features">Learn More</Link>
                    </Button>
                  </div>
                </motion.div>
                <motion.div variants={itemVariants} className="mt-12 border-t pt-6">
                  <div className="grid grid-cols-3">
                    {serviceFeatures.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={index}
                          className={`flex flex-col items-center gap-2 ${index < serviceFeatures.length - 1 ? 'border-r' : ''
                            }`}
                        >
                          <div className="p-2 border rounded-md inline-block">
                            <Icon className="w-6 h-6 text-foreground" />
                          </div>
                          <span className="text-sm font-medium">{item.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              <motion.div variants={itemVariants} className="relative w-full h-[10cm] md:h-[14cm]">
                <Image
                  src={image}
                  alt={title}
                  data-ai-hint={imageHint}
                  fill
                  className="object-contain "
                  priority
                />
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection id="features" className="py-20 md:py-20 bg-background">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = iconComponents[feature.icon];
                return (
                  <motion.div variants={itemVariants} key={index}>
                    <Card className="bg-secondary border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 rounded-2xl text-center h-full">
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
        <AnimatedSection className="py-20 md:py-32 bg-gray-900 text-white">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column */}
              <motion.div variants={itemVariants} className="lg:sticky top-24">
                <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                  HOW IT WORKS
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Our Proven Process</h2>
                <p className="mt-4 text-gray-400 max-w-lg">
                  We follow a structured, collaborative process to ensure exceptional results every time, turning complexity into clarity and vision into reality.
                </p>
                <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
                  <Link href="/contact">Get Started <ArrowRight className="ml-2" /></Link>
                </Button>
                <div className="mt-12 rounded-2xl overflow-hidden aspect-video">
                  <Image 
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1332" 
                    alt="Process overview"
                    data-ai-hint="team meeting"
                    width={1332}
                    height={749}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Right Column */}
              <motion.div variants={itemVariants} className="relative">
                <div className="absolute left-4 top-4 h-full w-px bg-gray-700 border-l border-dashed border-gray-600" aria-hidden="true"></div>
                <div className="space-y-16">
                  {process.map((step, index) => {
                    const Icon = Milestone;
                    return (
                      <div key={step.step} className="relative flex items-start gap-6">
                        <div className="relative z-10 flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-primary flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                        </div>
                        <div className="bg-gray-800/50 border border-gray-700/80 rounded-2xl p-6 w-full backdrop-blur-sm">
                          <p className="text-sm font-semibold text-primary mb-1">STEP {String(step.step).padStart(2, '0')}</p>
                          <h3 className="text-xl font-bold text-white">{step.title}</h3>
                          <p className="mt-2 text-gray-400">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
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

