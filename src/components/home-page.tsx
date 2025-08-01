
"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/home/hero-section';
import AboutSection from '@/components/home/about-section';
import ServicesSection from '@/components/home/services-section';
import FeaturesSection from '@/components/home/features-section';
import ProcessSection from '@/components/home/process-section';
import FaqSection from '@/components/home/faq-section';
import ContactSection from '@/components/home/contact-section';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Start button animation
      gsap.fromTo('.hero-cta-group', 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
      );
      
      const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
      
      sections.forEach((section) => {
        const title = section.querySelector('.section-title');
        const content = section.querySelectorAll('.section-content');
        const serviceCards = section.querySelectorAll('.service-card');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        });

        if (title) {
          tl.fromTo(title, 
            { opacity: 0, y: 40, visibility: 'hidden' }, 
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', visibility: 'visible' }
          );
        }
        
        if (content.length > 0) {
          tl.fromTo(content, 
            { opacity: 0, y: 40, visibility: 'hidden' }, 
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', visibility: 'visible' }, 
            title ? '-=0.6' : '0'
          );
        }

        if (serviceCards.length > 0) {
            tl.fromTo(serviceCards,
                { opacity: 0, y: 50, visibility: 'hidden' },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out', visibility: 'visible' },
                '-=0.5' 
            );
        }
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <FeaturesSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
