import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary">
             <path d="M13.4 2.6L12 2l-1.4.6-2.8 1.2-5.6 2.4.1 7.6 2.1 1.7L2 17l10 5 10-5-2.6-1.9 2.1-1.7.1-7.6-5.6-2.4-2.8-1.2zM12 13.1L4.5 9.4l7.5-3.2 7.5 3.2L12 13.1zM4.5 10.9l7.5 3.2v7.5L4.5 18v-7.1zM20 18l-7.5 3.6v-7.5l7.5-3.2V18z"/>
          </svg>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built with Nakshebaaz Portfolio. &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub Profile">
            <Github className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
          </Link>
          <Link href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile">
            <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
          </Link>
          <Link href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter Profile">
            <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
