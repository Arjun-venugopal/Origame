
"use client"
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { itemVariants } from '../home-page';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-34">
      <div className="container">
        <motion.div variants={itemVariants} className="relative bg-foreground rounded-lg shadow-2xl p-8 sm:p-12 text-center overflow-hidden">
          <div
            className="absolute inset-0 w-full h-full bg-background/5"
            style={{ zIndex: 1 }}
          />
          <Image
            src="https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?q=80&w=1170"
            alt="Abstract background"
            fill
            className="inset-0 object-cover"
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
                Get in Touch <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
