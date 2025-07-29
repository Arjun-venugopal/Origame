"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const OrigamiBirdIcon = () => (
    <svg 
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className="w-32 h-32"
    >
      <g id="origami-bird" style={{ transformOrigin: '50% 50%' }}>
        <path id="bird-wing-blue" fill="#4A77E8" d="m 102.5,73.5 -56.5,-18 56.5,53.5 z" />
        <path id="bird-body-black" fill="#18181B" d="m 102.5,108.5 -56.5,-53 L 100.5,152.5 Z" />
        <g id="bird-outline" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path id="outline-main" d="m 102.5,108.5 -56.5,-53 L 2,80 49,99 43,109 100.5,152.5 182,73 102.5,108.5 V 73.5 l -56.5,-18" />
            <path id="outline-head" d="M 2,80 24,72 49,99" />
        </g>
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
    gsap.set("#origami-bird", { scale: 1.5, rotation: -15 });

    const bird = preloaderRef.current?.querySelector('#origami-bird');

    tl.fromTo("#bird-outline", { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power3.out' })
      .fromTo("#bird-body-black", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, "-=0.8")
      .fromTo("#bird-wing-blue", { autoAlpha: 0, x: -20, rotation: -20 }, { autoAlpha: 1, x: 0, rotation: 0, duration: 0.9, ease: 'back.out(1.4)' }, "-=0.6")
      .to(bird, { 
        rotation: 0,
        y: -10,
        repeat: 3, 
        yoyo: true, 
        duration: 0.4, 
        ease: 'power1.inOut'
      }, "-=0.5")
      .fromTo(textRef.current?.children, 
        { autoAlpha: 0, y: 10 }, 
        { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out' }, 
        "-=1.2"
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
