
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

type IconName = 'Megaphone' | 'Gem' | 'WholeWord' | 'PencilRuler' | 'BarChart' | 'Target' | 'Users' | 'Mail' | 'Palette' | 'BotMessageSquare' | 'BrainCircuit' | 'Code' | 'Zap' | 'ShieldCheck' | 'ShoppingCart' | 'Briefcase' | 'PenTool' | 'Search';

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
  Search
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

  const { scrollYProgress: processScrollYProgress } = useScroll({
    target: processRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(processScrollYProgress, [0.1, 0.8], [0, 1]);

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
                      className="rounded-full border border-border backdrop-blur-md bg-background/30 hover:bg-blue-700/80 px-8 py-2 shadow-md transition-all"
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
                  className="object-contain rounded-lg"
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
        <AnimatedSection ref={processRef} className="py-20 md:py-32 bg-secondary">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">Our Proven Process</motion.h2>
              <motion.p variants={itemVariants} className="mt-4 text-muted-foreground">We follow a structured, collaborative process to ensure exceptional results every time, turning complexity into clarity and vision into reality.</motion.p>
            </div>

            <div className="mt-20 max-w-2xl mx-auto">
              <div className="relative">
                {/* The Path */}
                <div className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2">
                  <div className="absolute h-full w-full bg-border/50"></div>
                  <motion.div
                    className="absolute h-full w-full bg-primary origin-top"
                    style={{ scaleY: pathLength, boxShadow: '0 0 10px hsl(var(--primary))' }}
                  />
                </div>

                <div className="space-y-16 relative">
                  {process.map((step, index) => (
                    <motion.div
                      key={step.step}
                      className="flex items-start gap-6 md:gap-8"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Milestone */}
                      <div className="relative z-10 flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center font-bold text-primary">
                          {step.step}
                        </div>
                      </div>
                      {/* Content */}
                      <div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="mt-2 text-muted-foreground">{step.description}</p>
                      </div>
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
