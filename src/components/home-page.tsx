"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import FeaturesSection from "@/components/home/features-section";
import FaqSection from "@/components/home/faq-section";
import ContactSection from "@/components/home/contact-section";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero CTA animation
      gsap.fromTo(
        ".hero-cta-group",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.6 }
      );

      const sections = gsap.utils.toArray<HTMLElement>(".animated-section");

      sections.forEach((section) => {
        const title = section.querySelector(".section-title");
        const content = section.querySelectorAll(".section-content");
        const serviceCards = section.querySelectorAll(".service-card");
        const fadeItems = section.querySelectorAll(".fade-item");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        });

        // Title
        if (title) {
          tl.fromTo(
            title,
            { opacity: 0, y: 40, visibility: "hidden" },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", visibility: "visible" }
          );
        }

        // Content blocks
        if (content.length > 0) {
          tl.fromTo(
            content,
            { opacity: 0, y: 40, visibility: "hidden" },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              visibility: "visible",
            },
            title ? "-=0.6" : "0"
          );
        }

        // Service cards
        if (serviceCards.length > 0) {
          tl.fromTo(
            serviceCards,
            { opacity: 0, y: 50, visibility: "hidden" },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: "power3.out",
              visibility: "visible",
            },
            "-=0.5"
          );
        }

        // Extra fade-in items
        if (fadeItems.length > 0) {
          gsap.from(fadeItems, {
            opacity: 0,
            y: 40,
            scale: 0.95,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });

      // Parallax background elements
      gsap.utils.toArray(".parallax-bg").forEach((bg: any) => {
        gsap.to(bg, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: bg,
            scrub: true,
          },
        });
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
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
