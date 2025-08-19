
"use client"

import { forwardRef } from "react";
import { motion, MotionProps } from "framer-motion";
import Header from "./header";
import Footer from "./footer";
import HeroSection from "./home/hero-section";
import AboutSection from "./home/about-section";
import ServicesSection from "./home/services-section";
import FeaturesSection from "./home/features-section";
import FaqSection from "./home/faq-section";
import ContactSection from "./home/contact-section";
import Up from "./up";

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

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

interface AnimatedSectionProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
}

export const AnimatedSection = forwardRef<HTMLDivElement, AnimatedSectionProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
        className={className}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        {...props}
      >
        {children}
      </motion.section>
    );
  }
);
AnimatedSection.displayName = "AnimatedSection";


export default function HomePage() {
  return (
    <div className="bg-background">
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
      <Up />
    </div>
  );
}
