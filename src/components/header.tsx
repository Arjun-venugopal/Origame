"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowRight, ChevronDown, Instagram,Linkedin } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    { title: 'UX/UI Design', href: '/services/ux-ui-design' },
    { title: 'Web Development', href: '/services/web-development' },
    { title: 'Digital Marketing', href: '/services/digital-marketing' },
    { title: 'Branding & Identity', href: '/services/branding-identity' },
  ];

  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '/#about' },
    { title: 'Services', href: '/#services' },
    { title: 'Contact', href: '/contact' },
  ];


  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight">origame.in</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">Home</Link>
            <Link href="/#about" className="text-sm font-medium transition-colors hover:text-primary">About</Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm font-medium transition-colors hover:text-primary p-0 h-auto">
                  Services <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {services.map((service) => (
                  <DropdownMenuItem key={service.title} asChild>
                    <Link href={service.href}>{service.title}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/80">
                <Link href="/contact">
                  Get in touch <ArrowRight className="ml-2"/>
                </Link>
              </Button>
            </div>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-8 h-8"/>
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-primary text-primary-foreground p-0 flex flex-col w-full h-full">
                <div className="flex justify-between items-center p-6 border-b border-primary-foreground/20">
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                          <X className="w-8 h-8" />
                          <span className="sr-only">Close menu</span>
                      </Button>
                    </SheetClose>
                    <Button asChild className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                       <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    </Button>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <nav className="flex flex-col">
                    {navLinks.map((link, index) => (
                      <Link 
                        key={link.title} 
                        href={link.href} 
                        onClick={() => setMobileMenuOpen(false)} 
                        className="flex items-center gap-8 px-6 py-4 text-3xl font-medium transition-colors hover:bg-primary-foreground/10 border-b border-primary-foreground/20"
                      >
                         <span className="text-xl text-primary-foreground/50">0{index + 1}</span>
                         {link.title}
                      </Link>
                    ))}
                  </nav>
                </div>
                 <div className="flex justify-around items-center p-4 border-t border-primary-foreground/20">
                    <Link href="#" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><X className="w-8 h-8"/></Link>
                    <Link href="#" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Instagram className="w-8 h-8"/></Link>
                    <Link href="#" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Linkedin className="w-8 h-8"/></Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
