
"use client";

export function AnimatedEarth() {
  return (
    <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
      {/* Earth SVG - will be rotating */}
      <svg
        className="w-full h-full animate-spin-slow text-primary/70"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        fill="none" // Default fill for paths/lines
        stroke="currentColor" // Default stroke for paths/lines
        aria-hidden="true" // Decorative element
      >
        <defs>
          <clipPath id="earthClipPath">
            {/* Clip path to make the image and grid circular */}
            <circle cx="50" cy="50" r="45" />
          </clipPath>
        </defs>

        {/* Placeholder for remote sensing image, clipped to a circle */}
        <image
          href="https://placehold.co/100x100.png" // Square placeholder for 100x100 viewbox
          data-ai-hint="satellite earth"
          x="0" y="0" width="100" height="100"
          clip-path="url(#earthClipPath)"
          preserveAspectRatio="xMidYMid slice" // Ensures the image covers the circle
        />

        {/* Grid lines, drawn on top of the image and also clipped */}
        <g clip-path="url(#earthClipPath)" strokeOpacity="0.6">
          {/* Latitude lines (horizontal) */}
          {/* Calculations for x1,x2: x = 50 +/- sqrt(r^2 - (y_abs-50)^2) where r=45 */}
          {/* y=20 (dist 30 from center) => x = 50 +/- sqrt(45^2 - 30^2) = 50 +/- 33.54 => 16.46 to 83.54 */}
          <line x1="16.46" y1="20" x2="83.54" y2="20" strokeWidth="0.5" />
          {/* y=35 (dist 15 from center) => x = 50 +/- sqrt(45^2 - 15^2) = 50 +/- 42.43 => 7.57 to 92.43 */}
          <line x1="7.57" y1="35" x2="92.43" y2="35" strokeWidth="0.5" />
          {/* Equator */}
          <line x1="5" y1="50" x2="95" y2="50" strokeWidth="0.7" strokeOpacity="0.7" />
          {/* y=65 (dist 15 from center) */}
          <line x1="7.57" y1="65" x2="92.43" y2="65" strokeWidth="0.5" />
          {/* y=80 (dist 30 from center) */}
          <line x1="16.46" y1="80" x2="83.54" y2="80" strokeWidth="0.5" />

          {/* Longitude lines (simplified curved paths) */}
          {/* Central meridian */}
          <line x1="50" y1="5" x2="50" y2="95" strokeWidth="0.7" strokeOpacity="0.7" />
          {/* Lines to the right */}
          <path d="M50 5 C 65 25, 65 75, 50 95" strokeWidth="0.5" />
          <path d="M50 5 C 78 35, 78 65, 50 95" strokeWidth="0.5" /> {/* Wider curve */}
          {/* Lines to the left */}
          <path d="M50 5 C 35 25, 35 75, 50 95" strokeWidth="0.5" />
          <path d="M50 5 C 22 35, 22 65, 50 95" strokeWidth="0.5" /> {/* Wider curve */}
        </g>

        {/* Earth Outline - drawn last to be on top */}
        <circle cx="50" cy="50" r="45" strokeWidth="1.5" stroke="currentColor" fill="none" />
      </svg>
    </div>
  );
}
