"use client"; // Ensures this component runs on the client side in Next.js

// Import React hooks and libraries
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowRight, Code, Megaphone, Palette, Gem, LucideIcon } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import React from 'react';
import { cn } from '@/lib/utils'; // Utility for merging Tailwind classes conditionally

export default function Header() {
  // State to control mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Services dropdown menu items (used in desktop view)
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

  // Main navigation links
  const navLinks = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '/#about' },
    { title: 'Services', href: '/#services' },
    { title: 'Contact', href: '/contact' },
  ];

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4">
      {/* Header wrapper with glass effect */}
      <header className="bg-background/80 backdrop-blur-sm border border-border/50 shadow-sm rounded-full max-w-6xl mx-auto">
        <div className="container">
          <div className="flex justify-between items-center h-16">

            {/* Logo section */}
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight">origame.in</span>
              </Link>
            </div>

            {/* Desktop Navigation Menu */}
            <nav className="hidden md:flex items-center gap-2">
              <NavigationMenu>
                <NavigationMenuList>

                  {/* Home Link */}
                  <NavigationMenuItem>
                    <Link href="/" legacyBehavior passHref>
                      <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                        Home
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  {/* About Link */}
                  <NavigationMenuItem>
                    <Link href="/#about" legacyBehavior passHref>
                      <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                        About
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  {/* Services Dropdown */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      {/* Service list grid */}
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {services.map((component) => (
                          <ListItem
                            key={component.title}
                            title={component.title}
                            href={component.href}
                            icon={component.icon}
                          >
                            {component.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Contact Link */}
                  <NavigationMenuItem>
                    <Link href="/contact" legacyBehavior passHref>
                      <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                        Contact
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </nav>

            {/* Right-side buttons and mobile menu toggle */}
            <div className="flex items-center gap-4">
              
              {/* Desktop "Get in touch" button */}
              <div className="hidden md:block">
                <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/80">
                  <Link href="/contact">
                    Get in touch <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Mobile Menu (Sheet Component) */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                
                {/* Hamburger menu button */}
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-8 h-8" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>

                {/* Mobile menu content */}
                <SheetContent
                  side="left"
                  className="bg-primary text-primary-foreground p-0 flex flex-col w-full h-full"
                >

                  {/* Mobile menu header with close button and contact button */}
                  <div className="flex justify-between items-center p-4 border-b border-primary-foreground/20">
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                        <X className="w-8 h-8" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                    </SheetClose>
                    <Button asChild className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-sm h-auto px-4 py-2">
                      <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    </Button>
                  </div>

                  {/* Mobile menu navigation links */}
                  <div className="flex-1 flex flex-col justify-center">
                    <nav className="flex flex-col">
                      {navLinks.map((link, index) => (
                        <Link
                          key={link.title}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-6 px-6 py-4 text-2xl font-medium transition-colors hover:bg-primary-foreground/10 border-b border-primary-foreground/20"
                        >
                          {/* Numbered links */}
                          <span className="text-lg text-primary-foreground/50">0{index + 1}</span>
                          {link.title}
                        </Link>
                      ))}
                    </nav>
                  </div>

                  {/* Quick service icons in mobile menu footer */}
                  <div className="flex justify-around items-center p-4 border-t border-primary-foreground/20">
                    <Link href="/services/web-development" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Code className="w-6 h-6" /></Link>
                    <Link href="/services/ux-ui-design" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Palette className="w-6 h-6" /></Link>
                    <Link href="/services/digital-marketing" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Megaphone className="w-6 h-6" /></Link>
                    <Link href="/services/branding-identity" className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"><Gem className="w-6 h-6" /></Link>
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

/* 
 * ListItem Component
 * Reusable list item used in the Services dropdown menu
 */
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  Omit<React.ComponentPropsWithoutRef<"a">, "href"> & { href: string; icon: LucideIcon }
>(({ className, title, children, icon: Icon, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          {/* Icon + Title */}
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          {/* Description */}
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
