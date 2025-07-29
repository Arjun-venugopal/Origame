"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { OrigameIcon } from './icons';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 300);
      },
    });

    gsap.set(preloaderRef.current, { autoAlpha: 1 });

    tl.fromTo(iconRef.current, 
        { scale: 0.5, autoAlpha: 0 }, 
        { scale: 1, autoAlpha: 1, duration: 1, ease: 'power3.out' }
      )
      .fromTo(textRef.current?.children, 
        { autoAlpha: 0, y: 10 }, 
        { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out' }, 
        "-=0.5"
      )
      .to([iconRef.current, textRef.current], 
        { autoAlpha: 0, y: -20, duration: 0.8, ease: 'power3.in', delay: 0.8 }
      )
      .to(preloaderRef.current, 
        { yPercent: -100, duration: 1, ease: 'power4.inOut' },
        "-=0.3"
      );

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
       <OrigameIcon ref={iconRef} className="w-24 h-24 text-primary mb-4" />
      <div ref={textRef} className="flex text-2xl font-semibold text-foreground mt-4 tracking-widest">
        {'Origame.in'.split('').map((char, index) => <span key={index} className="inline-block">{char === ' ' ? '\u00A0' : char}</span>)}
      </div>
    </div>
  );
}
