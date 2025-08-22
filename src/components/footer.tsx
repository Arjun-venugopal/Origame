
"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AsteriskIcon } from './icons';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { itemVariants } from './home-page';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <motion.footer
      className="bg-background text-foreground"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        visible: { transition: { staggerChildren: 0.2 } }
      }}
    >
      <div className="container">

        <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8 items-center py-12 md:py-16">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight">Interested in working together?</h2>
            <p className="text-muted-foreground mt-2">We're excited to hear about your vision and explore how we can bring it to life together.</p>
          </div>
          <div className="flex justify-center md:justify-end">
            <Link href="/contact">
            <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
              Let's Work Together
            </Button>
            </Link>
          </div>
        </motion.div>

        <hr className="border-border" />

        <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8 items-center my-8 text-center md:text-left">
          <div>
            <p className="font-semibold">Email Us</p>
            <a href="mailto:example@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">example@gmail.com</a>
          </div>
          <div className="relative flex justify-center md:justify-end items-center mt-8 md:mt-0">
            <AsteriskIcon className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-24 text-border opacity-50 -z-10 hidden md:block animate-spin-slow" />
            <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link>
              <Link href="/#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link href="/#services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Service</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </nav>
          </div>
        </motion.div>

        <hr className="border-border" />

        <motion.div variants={itemVariants} className="py-6 my-4">
          <h1 className="text-6xl md:text-8xl lg:text-[5cm] font-bold text-center tracking-tighter flex items-center justify-center gap-4">
            Origame ➲
          </h1>
        </motion.div>

        <hr className="border-border" />

        <motion.div variants={itemVariants} className="mt-8 pb-8 text-center text-sm text-muted-foreground">
          <p>© {year} Origame. All rights reserved.</p>
        </motion.div>

      </div>
    </motion.footer>
  );
}
