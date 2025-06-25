"use client";

import Link from 'next/link';
import { Menu, Briefcase, User, GraduationCap, Lightbulb, Mail, FileText, Brain, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

const navItems = [
  { href: '#hero', label: 'Home', icon: <Home className="h-5 w-5" /> },
  { href: '#about', label: 'About', icon: <User className="h-5 w-5" /> },
  { href: '#experience', label: 'Experience', icon: <Briefcase className="h-5 w-5" /> },
  { href: '#education', label: 'Education', icon: <GraduationCap className="h-5 w-5" /> },
  { href: '#skills', label: 'Skills', icon: <Brain className="h-5 w-5" /> },
  { href: '#projects', label: 'Projects', icon: <Lightbulb className="h-5 w-5" /> },
  { href: '#cover-letter-forge', label: 'Cover Letter AI', icon: <FileText className="h-5 w-5" /> },
  { href: '#contact', label: 'Contact', icon: <Mail className="h-5 w-5" /> },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="#hero" className="mr-6 flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary">
             <path d="M13.4 2.6L12 2l-1.4.6-2.8 1.2-5.6 2.4.1 7.6 2.1 1.7L2 17l10 5 10-5-2.6-1.9 2.1-1.7.1-7.6-5.6-2.4-2.8-1.2zM12 13.1L4.5 9.4l7.5-3.2 7.5 3.2L12 13.1zM4.5 10.9l7.5 3.2v7.5L4.5 18v-7.1zM20 18l-7.5 3.6v-7.5l7.5-3.2V18z"/>
          </svg>
          <span className="font-bold text-primary">Nakshebaaz Portfolio</span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-md p-3 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {item.icon}
                    <span className="text-md font-medium">{item.label}</span>
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
