
"use client";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { OrigamiBirdIcon } from '@/components/icons';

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
    const outline = iconRef.current?.querySelector('[data-shape="outline"]') as SVGPathElement;
    const letters = textRef.current?.children;

    gsap.set(preloaderRef.current, { autoAlpha: 1 });
    gsap.set([blueWing, blackBase], { autoAlpha: 0 });
    gsap.set(outline, { autoAlpha: 1 });
    if (letters) {
      gsap.set(letters, { autoAlpha: 0, y: 20 });
    }
    
    let length = 0;
    if (outline) {
      length = outline.getTotalLength();
      gsap.set(outline, { strokeDasharray: length, strokeDashoffset: length });
    }
    
    tl
      .to(outline, { 
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut' 
      })
      .to([blueWing, blackBase], {
        autoAlpha: 1,
        duration: 1,
        ease: 'power2.out'
      }, "-=1")
      .to(letters, {
        autoAlpha: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out'
      }, "-=1.5")
      .to([iconRef.current, letters], {
        delay: 0.8,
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
        <OrigamiBirdIcon ref={iconRef} className="w-32 h-32 text-primary mb-4" />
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
