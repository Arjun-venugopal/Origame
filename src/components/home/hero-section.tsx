
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';



export default function HeroSection() {
  const [rotated, setRotated] = useState(true);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };


  return (
    <motion.section
      id="home"
      className="relative pt-32 pb-16 md:pt-40 md:pb-12 bg-background overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Animated floating background blobs */}
      <div aria-hidden="true" className="absolute inset-0">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl opacity-30"
        ></motion.div>
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl opacity-30"
        ></motion.div>
        <div className="absolute top-1/2 left-1/2 w-[50rem] h-[50rem] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-full filter blur-3xl opacity-50"></div>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <motion.div
            variants={itemVariants}
            className="max-w-none mx-auto lg:mx-0 text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-6xl md:text-[1.6cm] lg:text-[1.7cm] font-instrument-sans font-bold tracking-tighter text-foreground leading-tight">
              Crafting your fantasies
              with a twist of<br />
              <span className="text-primary font-pattaya text-6xl sm:text-7xl md:text-[2cm] lg:text-[2.5cm] inline-block  lg:ml-[5.2cm]">
                #creativity
              </span>
            </h1>
          </motion.div>

          {/* Description & Button */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center lg:items-start lg:pl-24 lg:pt-20 gap-8"
          >
            <p className="text-muted-foreground max-w-md text-center lg:text-left">
              We are more than just a design studio—we are a
              creative powerhouse dedicated to transforming ideas
              into stunning visuals and immersive experiences.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="group rounded-full bg-foreground text-background shadow-lg px-3 py-6 md:text-lg transition-transform duration-300 hover:bg-foreground/85"
              >
                Start Project
                <span className="rounded-full bg-white text-black items-center p-2 -rotate-45  transition-transform duration-300 ease-in-out group-hover:rotate-0">
                  <ArrowRight strokeWidth={3} className="transition-transform duration-300 ease-in-out " />
                </span>
              </Button>

            </Link>
          </motion.div>
        </div>

        {/* Image Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 relative"
        >
          <Image
            src="https://images.unsplash.com/photo-1636709133279-f4529ad96089?q=80&w=687"
            alt="Lithodeme Residence"
            quality={100}
            width={1200}
            height={600}
            className="rounded-lg shadow-lg w-full h-[6cm] md:h-[8cm] object-cover aspect-[2/1]"
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-background/50 backdrop-blur-sm p-3 sm:p-4 rounded-md text-foreground">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-foreground mr-2"></div>
              <h3 className="font-semibold text-sm sm:text-base">Origame.in</h3>
            </div>
            <p className="text-xs sm:text-sm">The future of Crafting</p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
