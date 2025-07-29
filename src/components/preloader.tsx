"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const OrigameIconForPreloader = () => (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="w-24 h-24 text-primary"
    >
      <g>
        <path id="origami-part-1" fill="currentColor" opacity="0.6" d="M0 50 L50 50 L100 0 L0 50 Z" />
        <path id="origami-part-2" fill="currentColor" opacity="0.8" d="M0 50 L50 50 L100 100 L0 50 Z" />
        <path id="origami-part-3" fill="currentColor" d="M50 50 L100 0 L100 100 L50 50 Z" />
      </g>
    </svg>
)

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 300);
      },
    });

    gsap.set(preloaderRef.current, { autoAlpha: 1 });

    const icon = preloaderRef.current?.querySelector('svg');

    tl.fromTo("#origami-part-1", { x: -100, y: -50, rotation: -45, scale: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power3.out' })
      .fromTo("#origami-part-2", { x: -100, y: 100, rotation: 45, scale: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power3.out' }, "-=0.8")
      .fromTo("#origami-part-3", { x: 100, y: 0, rotation: 0, scale: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power3.out' }, "-=0.8")
      .fromTo(textRef.current?.children, 
        { autoAlpha: 0, y: 10 }, 
        { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out' }, 
        "-=0.5"
      )
      .to([icon, textRef.current], 
        { autoAlpha: 0, y: -20, duration: 0.8, ease: 'power3.in', delay: 0.8 }
      )
      .to(preloaderRef.current, 
        { yPercent: -100, duration: 1, ease: 'power4.inOut' },
        "-=0.3"
      );

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
       <OrigameIconForPreloader />
      <div ref={textRef} className="flex text-2xl font-semibold text-foreground mt-4 tracking-widest">
        {'Origame.in'.split('').map((char, index) => <span key={index} className="inline-block">{char === ' ' ? '\u00A0' : char}</span>)}
      </div>
    </div>
  );
}
