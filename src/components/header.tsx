"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X, ArrowRight, Twitter, Instagram, Linkedin, ChevronDown, Code, ThumbsUp, Users, Brush } from 'lucide-react';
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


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
    { name: 'Home', href: '/', number: '01' },
    { name: 'About', href: '/#about', number: '02' },
  ];

  const serviceLinks = [
      { 
        name: 'Website Development', 
        href: '/services/website-development',
        description: 'Crafting modern, responsive websites.',
        icon: Code 
      },
      { 
        name: 'Social Media Promotion', 
        href: '/services/social-media-promotion',
        description: 'Boosting your brand\'s online presence.',
        icon: ThumbsUp
      },
      { 
        name: 'Social Media Managing', 
        href: '/services/social-media-managing',
        description: 'Engaging your audience effectively.',
        icon: Users
      },
      { 
        name: 'Creative Design', 
        href: '/services/creative-design',
        description: 'Bringing your vision to life with style.',
        icon: Brush
      },
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com' },
    { icon: Instagram, href: 'https://instagram.com' },
    { icon: Linkedin, href: 'https://linkedin.com' },
  ]

  const NavContent = () => (
    <>
      {navLinks.map(link => (
        <Link key={link.name} href={link.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
          {link.name}
        </Link>
      ))}
       <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors focus:outline-none">
          Service <ChevronDown className="w-4 h-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64">
          {serviceLinks.map(link => (
             <DropdownMenuItem key={link.name} asChild>
                <Link href={link.href} className="flex items-start gap-3">
                  <link.icon className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{link.name}</p>
                    <p className="text-xs text-muted-foreground">{link.description}</p>
                  </div>
                </Link>
             </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-sm shadow-sm" : "bg-transparent"
    )}>
      <div className="container">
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
                  <SheetContent side="left" className="bg-primary text-primary-foreground p-0 flex flex-col">
                    <div className="flex justify-between items-center p-6 border-b border-primary-foreground/20">
                      <SheetClose asChild>
                         <Button variant="ghost" size="icon" className="bg-primary-foreground text-primary rounded-full w-10 h-10 hover:bg-primary-foreground/90">
                            <X />
                            <span className="sr-only">Close menu</span>
                          </Button>
                      </SheetClose>
                      <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="rounded-full bg-foreground text-background hover:bg-foreground/80">Contact</Button>
                      </Link>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <nav className="flex flex-col">
                        {navLinks.map(link => (
                          <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 px-6 py-4 text-3xl font-medium border-b border-primary-foreground/20 transition-colors hover:bg-primary/90">
                            <span className="text-primary-foreground/50">{link.number}</span>
                            <span>{link.name}</span>
                          </Link>
                        ))}
                         <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="item-1" className="border-b border-primary-foreground/20">
                            <AccordionTrigger className="flex items-center gap-4 px-6 py-4 text-3xl font-medium transition-colors hover:bg-primary/90 hover:no-underline">
                               <div className="flex items-center gap-4">
                                <span className="text-primary-foreground/50">03</span>
                                <span>Service</span>
                               </div>
                            </AccordionTrigger>
                            <AccordionContent className="bg-primary/90">
                              {serviceLinks.map(link => (
                                <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block pl-16 pr-6 py-3 text-xl font-medium border-b border-primary-foreground/10 transition-colors hover:bg-primary">
                                  {link.name}
                                </Link>
                              ))}
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </nav>
                    </div>
                    <div className="flex justify-around items-center p-6 mt-auto">
                        {socialLinks.map((social, index) => (
                           <Link key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="text-primary-foreground hover:text-primary-foreground/80">
                             <social.icon className="w-6 h-6" />
                           </Link>
                        ))}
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
