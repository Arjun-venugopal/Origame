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

    gsap.set(preloaderRef.current, { autoAlpha: 1 });
    
    // Get the three triangular paths from OrigameIcon
    const topTriangle = iconRef.current?.querySelector('path:nth-child(1)'); // opacity 0.6
    const bottomTriangle = iconRef.current?.querySelector('path:nth-child(2)'); // opacity 0.8
    const rightTriangle = iconRef.current?.querySelector('path:nth-child(3)'); // opacity 1

    // Initial state - all triangles hidden and scaled down
    gsap.set([topTriangle, bottomTriangle, rightTriangle], { 
      autoAlpha: 0, 
      scale: 0, 
      transformOrigin: '50% 50%',
      rotation: -180
    });

    tl
      // First triangle appears with rotation and scale
      .to(topTriangle, {
        autoAlpha: 0.6, // Match original opacity
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
      })
      // Second triangle appears with stagger
      .to(bottomTriangle, {
        autoAlpha: 0.8, // Match original opacity
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
      }, "-=0.4")
      // Third triangle completes the logo
      .to(rightTriangle, {
        autoAlpha: 1, // Full opacity
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
      }, "-=0.4")
      // Entire icon pulses to show completion
      .to(iconRef.current, {
        scale: 1.2,
        duration: 0.4,
        ease: 'power2.out'
      })
      .to(iconRef.current, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.out'
      })
      // Icon spins as if folding/unfolding like origami
      .to(iconRef.current, {
        rotationY: 180,
        duration: 0.8,
        ease: 'power2.inOut'
      })
      .to(iconRef.current, {
        rotationY: 360,
        duration: 0.8,
        ease: 'power2.inOut'
      })
      // Individual triangles animate with wave effect
      .to([topTriangle, bottomTriangle, rightTriangle], {
        scaleX: 1.1,
        duration: 0.3,
        stagger: 0.1,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1
      }, "-=0.5")
      // Color pulse effect
      .to(iconRef.current, {
        filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))',
        duration: 0.6,
        ease: 'power2.out'
      })
      .to(iconRef.current, {
        filter: 'drop-shadow(0 0 0px rgba(59, 130, 246, 0))',
        duration: 0.6,
        ease: 'power2.out'
      })
      // Text animation with typewriter effect
      .fromTo(textRef.current?.children,
        { autoAlpha: 0, y: 30, rotationX: -90 },
        { 
          autoAlpha: 1, 
          y: 0, 
          rotationX: 0,
          stagger: 0.08, 
          duration: 0.6, 
          ease: 'back.out(1.7)' 
        },
        "-=1.5"
      )
      // Glowing effect on text
      .to(textRef.current, {
        textShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
        duration: 0.5,
        ease: 'power2.out'
      }, "-=0.5")
      // Final morphing animation - triangles slide out
      .to(topTriangle, {
        y: -20,
        rotation: 15,
        duration: 0.8,
        ease: 'power2.in'
      }, "+=1")
      .to(bottomTriangle, {
        y: 20,
        rotation: -15,
        duration: 0.8,
        ease: 'power2.in'
      }, "-=0.6")
      .to(rightTriangle, {
        x: 20,
        rotation: 30,
        duration: 0.8,
        ease: 'power2.in'
      }, "-=0.6")
      // Everything fades and moves up
      .to([iconRef.current, textRef.current], {
        autoAlpha: 0,
        y: -50,
        scale: 0.8,
        duration: 1,
        ease: 'power3.in'
      }, "-=0.2")
      .to(preloaderRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut'
      }, "-=0.3");

  }, [onComplete]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 opacity-50"></div>
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center">
        <OrigameIcon ref={iconRef} className="w-32 h-32 text-primary drop-shadow-lg" />
        <div ref={textRef} className="flex text-3xl font-bold text-foreground mt-6 tracking-widest">
          {'Origame.in'.split('').map((char, index) => (
            <span 
              key={index} 
              className="inline-block transition-all duration-300 hover:text-blue-500"
            >
              {char === '.' ? char : char}
            </span>
          ))}
        </div>
        
        {/* Loading bar */}
        <div className="w-48 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-8 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full animate-loading-bar"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.2;
          }
          33% {
            transform: translateY(-15px) rotate(120deg);
            opacity: 0.6;
          }
          66% {
            transform: translateY(-5px) rotate(240deg);
            opacity: 0.4;
          }
        }
        
        @keyframes loading-bar {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        
        .animate-loading-bar {
          animation: loading-bar 4s ease-out;
        }
      `}</style>
    </div>
  );
}