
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

    const topTriangle = iconRef.current?.querySelector('path:nth-child(1)');
    const bottomTriangle = iconRef.current?.querySelector('path:nth-child(2)');
    const rightTriangle = iconRef.current?.querySelector('path:nth-child(3)');
    const letters = textRef.current?.children;

    gsap.set(preloaderRef.current, { autoAlpha: 1 });
    gsap.set([topTriangle, bottomTriangle, rightTriangle], { autoAlpha: 0, transformOrigin: '50% 50%' });
    if (letters) {
      gsap.set(letters, { autoAlpha: 0, y: 20 });
    }

    tl
      .to(topTriangle, { 
        autoAlpha: 0.6, 
        scale: 1, 
        rotation: 0, 
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      })
      .to(bottomTriangle, { 
        autoAlpha: 0.8, 
        scale: 1, 
        rotation: 0, 
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      }, "-=0.6")
      .to(rightTriangle, { 
        autoAlpha: 1, 
        scale: 1, 
        rotation: 0, 
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      }, "-=0.6")
      
      .to(iconRef.current, { 
        scale: 1.1, 
        duration: 0.3, 
        ease: 'power2.inOut', 
        yoyo: true, 
        repeat: 1 
      })
      
      .to(letters, {
        autoAlpha: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out'
      }, "-=0.5")

      .to([topTriangle, bottomTriangle, rightTriangle, letters], {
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
        <OrigameIcon ref={iconRef} className="w-24 h-24 text-primary mb-4" />
        <div ref={textRef} className="flex text-2xl font-semibold text-foreground tracking-wider">
          {'Origame.in'.split('').map((char, index) => (
            <span key={index} className="inline-block">
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
