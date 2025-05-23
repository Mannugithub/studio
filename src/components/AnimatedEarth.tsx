
"use client";

import { TreePine } from 'lucide-react'; // Changed from Leaf to TreePine

export function AnimatedEarth() {
  return (
    <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
      {/* Earth SVG - will be rotating */}
      <svg 
        className="w-full h-full animate-spin-slow text-primary/70"
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg"
        fill="none" 
        stroke="currentColor"
        aria-hidden="true" // Decorative element
      >
        <circle cx="50" cy="50" r="45" strokeWidth="2.5" />
        
        {/* Simplified World Map Outlines */}
        {/* Path 1 (Americas-ish) */}
        <path strokeWidth="2" d="M30 25 C 20 30, 15 50, 25 75 L 35 70 C 45 50, 40 30, 30 25 Z" />
        {/* Path 2 (Africa/Europe-ish) */}
        <path strokeWidth="2" d="M45 20 C 55 15, 70 20, 75 35 L 70 65 C 60 75, 45 70, 40 55 C 38 40, 45 20, 45 20 Z" />
        {/* Path 3 (Asia/Australia-ish) */}
        <path strokeWidth="2" d="M70 45 C 85 40, 90 55, 80 70 L 65 75 C 55 65, 60 50, 70 45 Z" />

      </svg>

      {/* TreePine Icons for "tree importance" */}
      <TreePine 
        className="absolute top-[18%] left-[30%] transform -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '0s' }} 
        aria-hidden="true"
      />
      <TreePine 
        className="absolute bottom-[25%] right-[20%] transform translate-x-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '0.7s' }} 
        aria-hidden="true"
      />
      <TreePine 
        className="absolute top-[50%] left-[15%] transform -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '1.4s' }} 
        aria-hidden="true"
      />
       <TreePine 
        className="absolute top-[30%] right-[15%] transform translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-[hsl(var(--chart-2))] animate-pulse opacity-70" 
        style={{ animationDelay: '0.3s' }} 
        aria-hidden="true"
      />
       <TreePine 
        className="absolute bottom-[15%] left-[45%] transform -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 text-[hsl(var(--chart-2))] animate-pulse opacity-70" 
        style={{ animationDelay: '1.0s' }} 
        aria-hidden="true"
      />
    </div>
  );
}

