
"use client"
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { itemVariants } from '../home-page';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container">
        <motion.div variants={itemVariants} className="relative bg-foreground rounded-lg shadow-2xl p-8 sm:p-12 text-center overflow-hidden">
          <div
            className="absolute inset-0 w-full h-full bg-background/5"
            style={{ zIndex: 1 }}
          />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-background">
              Ready to Fold Your Ideas into Reality?
            </h2>
            <p className="mt-4 text-background/80 max-w-2xl mx-auto">
              Let's create something extraordinary together. Contact us to get started on your next project.
            </p>
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="mt-8 bg-background text-foreground hover:bg-background/90">
                Get in Touch <ArrowRight className="ml-2"/>
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
