"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X, ArrowRight } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
  ];

  const NavContent = () => (
    <>
      {navLinks.map(link => (
        <Link key={link.name} href={link.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
          {link.name}
        </Link>
      ))}
    </>
  );

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-sm shadow-sm" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
              <div className="md:hidden">
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu/>
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <div className="flex flex-col gap-6 pt-10">
                      <Link href="/" className="flex items-center gap-2 mb-4">
                        <span className="text-xl font-bold tracking-tighter">origame.in</span>
                      </Link>
                      <NavContent />
                      <Button>Get in touch <ArrowRight /></Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tighter">origame.in</span>
              </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <NavContent />
          </nav>
          
          <div className="hidden md:block">
            <Button className="rounded-full bg-foreground text-background hover:bg-foreground/80">Get in touch <ArrowRight /></Button>
          </div>
        </div>
      </div>
    </header>
  );
}
