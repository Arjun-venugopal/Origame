
"use client"

import { Button } from '@/components/ui/button';
import PixelCard from '@/components/ui/pixel';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { itemVariants } from '../home-page';

export default function AboutSection() {
  return (
    <section id="about" className="py-10 md:py-24 bg-background">
      <div className="container">
        <motion.p variants={itemVariants} className="text-center md:text-left mb-2 md:mb-0 text-sm text-muted-foreground ">Origame</motion.p>
        <div className="text-center md:text-left lg:ml-[10cm] xl:ml-[16cm] mx-auto">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl  xl:text-5xl font-bold tracking-tight leading-tight">
            Folding Vision into Reality.
          </motion.h2>
          <motion.p variants={itemVariants} className="mt-6 md:text-[.4cm] text-muted-foreground max-w-3xl">
            We believe that great design is like origami. It starts with a simple sheet of potential—blank, unassuming, and full of promise. With precision, creativity, and care, that sheet is folded, layer by layer, into something beautiful, functional, and inspiring. At the heart of this process is intention: every crease, every angle, every detail is purposeful.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 w-full md:grid-cols-3 gap-10">

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5 }} className="relative rounded-lg overflow-hidden h-[5cm] md:h-96 text-white p-6 flex flex-col justify-between">
            <Image
              src="https://images.unsplash.com/photo-1614852624575-7f5e2bf8cc99?q=80&w=1170.jpg"
              alt="Abstract pink aura"
              data-ai-hint="pink aura"
              layout="fill"
              objectFit="cover"
              className="z-0"
            />
            <div className="relative z-10">
              <h3 className="font-semibold text-lg">Design with Heart</h3>
            </div>
            <div className="relative z-10">
              <p className="text-sm">Where empathy meets creativity. We craft visuals that connect deeply, inspire trust, and leave a lasting emotional imprint.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03, y: -5 }} className="relative rounded-lg overflow-hidden h-[5cm] md:h-96 text-white p-6 flex flex-col justify-between">
            <Image
              src="https://images.unsplash.com/photo-1646038572822-432f8ccf2522?q=80&w=687.jpg"
              alt="Abstract blue and orange aura"
              data-ai-hint="blue orange aura"
              layout="fill"
              objectFit="cover"
              className="z-0"
            />
            <div className="relative z-10">
              <h3 className="font-semibold text-lg">Vision Beyond the Visible</h3>
            </div>
            <div className="relative z-10">
              <p className="text-sm">Guided by intuition and foresight, we design solutions that anticipate needs, set trends, and stand the test of time.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative rounded-lg overflow-hidden h-[5cm] md:h-96 bg-primary text-white flex flex-col justify-center ">
            <PixelCard variant="blue">
              <div className="space-y-3 absolute p-7 flex flex-col items-center md:items-start md:justify-end lg:mt-[6cm] lg:mr-[2cm]">
                <h3 className="font-semibold text-lg text-center">
                  Interested in working together?
                </h3>
                <Link href="/contact">
                  <Button variant="secondary" className="bg-white text-black hover:bg-white/85">
                    Get in touch
                  </Button>
                </Link>
              </div>

            </PixelCard>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
