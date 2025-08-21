
"use client";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 300);
      },
    });

    const letters = textRef.current?.children;

    gsap.set(preloaderRef.current, { autoAlpha: 1 });
    if (letters) {
      gsap.set(letters, { autoAlpha: 0 });
    }
    
    tl
      .to(letters, {
        autoAlpha: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.5
      })
      .to(letters, {
        delay: 0.8,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.4,
        ease: 'power3.in'
      })
      .to(preloaderRef.current, {
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power2.inOut'
      }, "-=0.2");

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background pointer-events-none">
      <div className="relative z-10 flex flex-col items-center">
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
