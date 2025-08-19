
"use client";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { OrigameIcon } from '@/components/icons';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 300);
      },
    });

    const blueWing = iconRef.current?.querySelector('[data-shape="blue-wing"]');
    const blackBase = iconRef.current?.querySelector('[data-shape="black-base"]');
    const outline = iconRef.current?.querySelector('[data-shape="outline"]');
    const letters = textRef.current?.children;

    gsap.set(preloaderRef.current, { autoAlpha: 1 });
    gsap.set([blueWing, blackBase, outline], { autoAlpha: 0, scale: 0.5, transformOrigin: '50% 50%' });
    if (letters) {
      gsap.set(letters, { autoAlpha: 0, y: 20 });
    }
    gsap.set(blueWing, { transformOrigin: '25% 90%'}); // Set transform origin for flapping

    tl
      .to(outline, { 
        autoAlpha: 1, 
        scale: 1,
        duration: 1.2, 
        ease: 'power3.out' 
      })
      .to(blackBase, { 
        autoAlpha: 1, 
        scale: 1,
        duration: 0.8, 
        ease: 'power3.out' 
      }, "-=0.8")
      .to(blueWing, { 
        autoAlpha: 1, 
        scale: 1,
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      }, "-=0.6")

      // Flying animation
      .to(blueWing, {
        rotation: -25,
        duration: 0.3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 3,
      }, "+=0.2")
       .to(iconRef.current, {
        y: '-=15',
        duration: 0.3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 3
      }, "<")

      .to(letters, {
        autoAlpha: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out'
      }, "-=1.5")

      .to([iconRef.current, letters], {
        delay: 0.5,
        autoAlpha: 0,
        y: -40,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.in'
      })

      .to(preloaderRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut'
      }, "-=0.5");

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="relative z-10 flex flex-col items-center">
        <OrigameIcon ref={iconRef} className="w-32 h-32 text-primary mb-4" />
        <div ref={textRef} className="flex text-2xl font-semibold text-foreground tracking-wider">
          {'Origame.in'.split('').map((char, index) => (
            <span key={index} className="inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
