import { type SVGProps } from 'react';

export function Logo({ className = "w-8 h-8", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="logo-right-wing" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e3a8a" /> {/* Deep Navy */}
          <stop offset="100%" stopColor="#2563eb" /> {/* Core Blue */}
        </linearGradient>
        <linearGradient id="logo-left-wing" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" /> {/* Electric Blue */}
          <stop offset="100%" stopColor="#93c5fd" /> {/* Light Blue highlight */}
        </linearGradient>
        <filter id="logo-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>
      
      <g filter="url(#logo-shadow)">
        {/* Right Wing (Darker for depth) */}
        <path 
          d="M42 6 L20 26 L26 42 Z" 
          fill="url(#logo-right-wing)" 
        />
        
        {/* Left Wing (Lighter, overlapping) */}
        <path 
          d="M42 6 L6 22 L20 26 Z" 
          fill="url(#logo-left-wing)" 
        />
        
        {/* Center fold highlight for 3D realism */}
        <path 
          d="M42 6 L20 26 L21 26 L42 7 Z" 
          fill="#ffffff" 
          opacity="0.5" 
        />
      </g>
    </svg>
  );
}
