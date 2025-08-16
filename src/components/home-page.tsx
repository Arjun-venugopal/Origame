
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import FeaturesSection from "@/components/home/features-section";
import FaqSection from "@/components/home/faq-section";
import ContactSection from "@/components/home/contact-section";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AnimatedSection = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.section
      className={className}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  );
};


export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={mainRef} className="bg-background">
      <Header />
      <main>
        <HeroSection />
        <AnimatedSection>
            <AboutSection />
        </AnimatedSection>
        <AnimatedSection>
            <ServicesSection />
        </AnimatedSection>
        <AnimatedSection>
            <FeaturesSection />
        </AnimatedSection>
        <AnimatedSection>
            <FaqSection />
        </AnimatedSection>
        <AnimatedSection>
            <ContactSection />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}

export { AnimatedSection, itemVariants };
