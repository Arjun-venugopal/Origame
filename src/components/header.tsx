
"use client"; 

import { useState } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import { Menu, X, ArrowRight, Code, Megaphone, Palette, Gem, LucideIcon, Instagram, Twitter, Linkedin } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "./ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import React from 'react';
import { cn } from '@/lib/utils'; 

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services: { title: string; href: string; description: string, icon: LucideIcon }[] = [
    {
      title: 'UX/UI Design',
      href: '/services/ux-ui-design',
      description: 'Crafting intuitive and beautiful user interfaces for seamless digital experiences.',
      icon: Palette
    },
    {
      title: 'Web Development',
      href: '/services/web-development',
      description: 'Building robust, high-performance websites and applications with modern technologies.',
      icon: Code
    },
    {
      title: 'Digital Marketing',
      href: '/services/digital-marketing',
      description: 'Driving growth and engagement through data-driven marketing strategies.',
      icon: Megaphone
    },
    {
      title: 'Branding & Identity',
      href: '/services/branding-identity',
      description: 'Creating memorable brand identities that resonate with your target audience.',
      icon: Gem
    },
  ];

  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '/#about' },
    { title: 'Service', href: '/#services' },
    { title: 'Contact', href: '/contact' },
  ];

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4">
      <header className="bg-foreground/5 border border-foreground/10 backdrop-blur-xl shadow-sm rounded-full max-w-6xl mx-auto text-primary-foreground">
        <div className="container">
          <div className="flex justify-between items-center h-16">

            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight">origame.in</span>
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-2">
              <NavigationMenu>
                <NavigationMenuList>

                  <NavigationMenuItem>
                    <Link href="/" legacyBehavior passHref>
                      <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-foreground/10 focus:bg-foreground/10")}>
                        Home
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link href="/#about" legacyBehavior passHref>
                      <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-foreground/10 focus:bg-foreground/10")}>
                        About
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent hover:bg-foreground/10 focus:bg-foreground/10">Services</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-foreground/90 border-foreground/20 text-primary-foreground">
                        {services.map((component) => (
                          <ListItem
                            key={component.title}
                            title={component.title}
                            href={component.href}
                            icon={component.icon}
                            className="hover:bg-primary-foreground/10 focus:bg-primary-foreground/10"
                          >
                            {component.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link href="/contact" legacyBehavior passHref>
                      <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent hover:bg-foreground/10 focus:bg-foreground/10")}>
                        Contact
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </nav>

            <div className="flex items-center gap-4">
              
              <div className="hidden md:block">
                <Button asChild className="rounded-full bg-primary-foreground text-foreground hover:bg-primary-foreground/80">
                  <Link href="/contact">
                    Get in touch <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>

              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-8 h-8" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>

                <SheetContent
                  side="left"
                  className="bg-primary text-primary-foreground p-0 flex flex-col w-full h-full"
                >
                    <div className="flex justify-between items-center p-6 border-b border-primary-foreground/20">
                      <SheetClose asChild>
                        <Button variant="secondary" size="icon" className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-12 h-12">
                          <X className="w-6 h-6" />
                          <span className="sr-only">Close menu</span>
                        </Button>
                      </SheetClose>
                      <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-semibold h-12 px-6">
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
                            className="flex items-center gap-6 px-6 py-5 text-3xl font-medium transition-colors hover:bg-primary-foreground/10 border-b border-primary-foreground/20"
                            >
                            <span className="text-lg text-primary-foreground/50 w-6 text-right">0{index + 1}</span>
                            {link.title}
                            </Link>
                        ))}
                        </nav>
                    </div>

                    <div className="grid grid-cols-3 items-center p-4 border-t border-primary-foreground/20">
                        <Link href="#" className="flex justify-center p-4 hover:bg-primary-foreground/10 rounded-lg transition-colors border-r border-primary-foreground/20"><Twitter className="w-6 h-6" /></Link>
                        <Link href="#" className="flex justify-center p-4 hover:bg-primary-foreground/10 rounded-lg transition-colors border-r border-primary-foreground/20"><Instagram className="w-6 h-6" /></Link>
                        <Link href="#" className="flex justify-center p-4 hover:bg-primary-foreground/10 rounded-lg transition-colors"><Linkedin className="w-6 h-6" /></Link>
                    </div>

                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon: LucideIcon }
>(({ className, title, children, icon: Icon, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href!}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-primary-foreground/70">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
