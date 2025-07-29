import { OrigameIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Github, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-4">
                <OrigameIcon className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold tracking-tighter">Origame</span>
              </Link>
              <p className="text-muted-foreground text-sm max-w-xs">Crafting Digital Experiences with Precision and Flair.</p>
              <div className="flex gap-4 mt-6">
                <Link href="#" aria-label="Twitter"><Button variant="ghost" size="icon"><Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" /></Button></Link>
                <Link href="#" aria-label="Github"><Button variant="ghost" size="icon"><Github className="w-5 h-5 text-muted-foreground hover:text-primary" /></Button></Link>
                <Link href="#" aria-label="LinkedIn"><Button variant="ghost" size="icon"><Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary" /></Button></Link>
              </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-2">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Case Studies</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Origame Reimagined. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
