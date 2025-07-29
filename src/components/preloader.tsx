"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const OrigamiBirdIcon = () => (
    <svg 
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 text-primary"
    >
        <g id="origami-bird" style={{ transformOrigin: '50% 50%' }}>
            <path id="bird-body-main" fill="currentColor" opacity="0.9" d="M20 100 L50 70 L80 100 L50 90 Z" />
            <path id="bird-wing-left" fill="currentColor" opacity="0.7" d="M50 70 L5 40 L20 100 Z" />
            <path id="bird-wing-right" fill="currentColor" opacity="0.7" d="M50 70 L95 40 L80 100 Z" />
            <path id="bird-head" fill="currentColor" d="M50 70 L50 20 L75 45 Z" />
            <path id="bird-beak" fill="currentColor" opacity="0.8" d="M50 20 L40 25 L50 30 Z" />
        </g>
    </svg>
);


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
    gsap.set("#origami-bird", { scale: 1.5 });

    const bird = preloaderRef.current?.querySelector('#origami-bird');

    tl.fromTo("#bird-body-main", { autoAlpha: 0, y: 50, rotation: -20 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.7)' })
      .fromTo("#bird-wing-left", { autoAlpha: 0, x: 30, rotation: 45 }, { autoAlpha: 1, x: 0, rotation: 0, duration: 0.7, ease: 'power3.out' }, "-=0.6")
      .fromTo("#bird-wing-right", { autoAlpha: 0, x: -30, rotation: -45 }, { autoAlpha: 1, x: 0, rotation: 0, duration: 0.7, ease: 'power3.out' }, "-=0.7")
      .fromTo("#bird-head", { autoAlpha: 0, y: 20, scaleY: 0 }, { autoAlpha: 1, y: 0, scaleY: 1, duration: 0.6, ease: 'power3.out', transformOrigin: "bottom center" }, "-=0.5")
      .fromTo("#bird-beak", { autoAlpha: 0, x: 10 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: 'power2.out' }, "-=0.3")
      .to(bird, { rotation: -5, yoyo: true, repeat: 3, duration: 0.3, ease: 'power1.inOut'}, "-=0.5")
      .fromTo(textRef.current?.children, 
        { autoAlpha: 0, y: 10 }, 
        { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out' }, 
        "-=0.8"
      )
      .to([bird, textRef.current], 
        { autoAlpha: 0, y: -20, duration: 0.8, ease: 'power3.in', delay: 0.8 }
      )
      .to(preloaderRef.current, 
        { yPercent: -100, duration: 1, ease: 'power4.inOut' },
        "-=0.3"
      );

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
       <OrigamiBirdIcon />
      <div ref={textRef} className="flex text-2xl font-semibold text-foreground mt-4 tracking-widest">
        {'Origame.in'.split('').map((char, index) => <span key={index} className="inline-block">{char === ' ' ? '\u00A0' : char}</span>)}
      </div>
    </div>
  );
}
