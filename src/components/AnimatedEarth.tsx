
"use client";

import { Leaf } from 'lucide-react';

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
        {/* Simplified continent shapes - purely illustrative */}
        <path strokeWidth="2" d="M40,25 C20,30 25,70 40,75" />
        <path strokeWidth="2" d="M55,20 C80,25 75,70 55,80" />
        <path strokeWidth="1.5" d="M45,60 Q50,50 55,60" />
        {/* Lines of longitude/latitude - illustrative */}
        <path strokeWidth="1" opacity="0.6" d="M50,5 L50,95" />
        <path strokeWidth="1" opacity="0.6" d="M5,50 L95,50" />
        <ellipse cx="50" cy="50" rx="20" ry="45" strokeWidth="0.5" opacity="0.4" />
        <ellipse cx="50" cy="50" rx="35" ry="45" strokeWidth="0.5" opacity="0.4" />
      </svg>

      {/* Leaf Icons for "tree importance" */}
      {/* These are positioned relative to the container div */}
      <Leaf 
        className="absolute top-[10%] left-[45%] transform -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '0s' }} 
        aria-hidden="true"
      />
      <Leaf 
        className="absolute bottom-[20%] right-[25%] transform translate-x-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '0.7s' }} 
        aria-hidden="true"
      />
      <Leaf 
        className="absolute top-[50%] left-[15%] transform -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--chart-2))] animate-pulse opacity-80" 
        style={{ animationDelay: '1.4s' }} 
        aria-hidden="true"
      />
    </div>
  );
}
