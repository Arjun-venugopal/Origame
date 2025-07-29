
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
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
            <Link href="/#contact" className="text-sm font-medium transition-colors hover:text-primary">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Button className="rounded-full bg-foreground text-background hover:bg-foreground/80">
                Get in touch <ArrowRight className="ml-2"/>
              </Button>
            </div>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-8 h-8"/>
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background text-foreground p-0 flex flex-col w-full">
                <div className="flex justify-between items-center p-6 border-b border-border">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                      <span className="text-xl font-bold tracking-tight">origame.in</span>
                   </Link>
                  <SheetClose asChild>
                     <Button variant="ghost" size="icon">
                        <X className="w-8 h-8" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                  </SheetClose>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <nav className="flex flex-col items-center gap-8">
                     <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-medium transition-colors hover:text-primary">Home</Link>
                     <Link href="/#about" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-medium transition-colors hover:text-primary">About</Link>
                     <Link href="/#services" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-medium transition-colors hover:text-primary">Services</Link>
                     <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="text-4xl font-medium transition-colors hover:text-primary">Contact</Link>
                  </nav>
                </div>
                 <div className="p-6 mt-auto">
                    <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">Get in touch <ArrowRight className="ml-2"/></Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
