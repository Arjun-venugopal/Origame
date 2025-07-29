"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { OrigameIcon } from '@/components/icons';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 200);
      },
    });

    gsap.set(preloaderRef.current, { yPercent: 0 });

    tl.fromTo(logoRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo(textRef.current?.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out' }, "-=0.5")
      .to([logoRef.current, textRef.current], { opacity: 0, y: -20, duration: 0.8, ease: 'power3.in', delay: 0.8 })
      .to(preloaderRef.current, { yPercent: -100, duration: 1, ease: 'power4.inOut' });

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <OrigameIcon ref={logoRef} className="w-24 h-24 text-primary" />
      <div ref={textRef} className="flex text-2xl font-semibold text-primary mt-4 tracking-widest uppercase">
        {'Origame'.split('').map((char, index) => <span key={index} className="inline-block">{char}</span>)}
      </div>
    </div>
  );
}
