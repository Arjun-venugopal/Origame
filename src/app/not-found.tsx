
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const numberVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  }),
};

export default function NotFound() {
  return (
    <div className="bg-background">
      <Header />
      <motion.main
        className="flex flex-col items-center justify-center min-h-[calc(100vh-192px)] bg-background text-foreground text-center px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="relative w-64 h-64 md:w-80 md:h-80 mb-8">
          <Image
            src="https://placehold.co/400x400.png"
            alt="Lost astronaut"
            data-ai-hint="lost astronaut"
            layout="fill"
            objectFit="contain"
            className="rounded-lg"
          />
        </motion.div>

        <div className="flex justify-center text-8xl md:text-9xl font-bold text-primary tracking-tighter -mt-8 mb-4">
          {'404'.split('').map((char, i) => (
            <motion.span key={i} custom={i} variants={numberVariants}>
              {char}
            </motion.span>
          ))}
        </div>

        <motion.h2
          variants={itemVariants}
          className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Oops! Page Not Found.
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-md text-muted-foreground"
        >
          It seems you've taken a wrong turn in the digital cosmos. The page you are looking for
          doesn't exist or has been moved to another galaxy.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back Home
            </Link>
          </Button>
        </motion.div>
      </motion.main>
      <Footer />
    </div>
  );
}
