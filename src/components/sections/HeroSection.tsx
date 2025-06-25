
import { Button } from "@/components/ui/button";
import { userProfile } from "@/lib/data";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle, hsl(var(--primary) / 0.1) 0.5px, transparent 0.5px)', backgroundSize: '20px 20px'}}></div>
      <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
        <div className="mb-6 animate-drop-in" style={{ animationDelay: '200ms' }}>
          <Image 
            src={userProfile.profileImage}
            alt={userProfile.name} 
            width={160} 
            height={160} 
            data-ai-hint="professional portrait"
            priority={true}
            className="rounded-full mx-auto shadow-2xl border-4 border-background object-cover"
          />
        </div>
        <h1 
          className="text-4xl font-extrabold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl animate-drop-in"
          style={{ animationDelay: '300ms' }}
        >
          Maneesh Yadav
        </h1>
        <p 
          className="mt-4 max-w-md mx-auto text-lg text-foreground sm:text-xl md:mt-6 md:max-w-3xl md:text-2xl animate-drop-in"
          style={{ animationDelay: '400ms' }}
        >
          Geospatial Developer & AI Enthusiast
        </p>
        <div 
          className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 animate-drop-in"
          style={{ animationDelay: '500ms' }}
        >
          <Button asChild size="lg" className="shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto">
            <Link href="#contact">Contact Me</Link>
          </Button>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-drop-in" style={{ animationDelay: '700ms' }}>
          <Link href="#about" aria-label="Scroll to about section">
            <ArrowDown className="h-8 w-8 text-primary/70 animate-bounce hover:text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
