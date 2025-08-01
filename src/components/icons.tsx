import * as React from 'react';

export const OrigameIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
  (props, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g>
        <path fill="currentColor" opacity="0.6" d="M0 50 L50 50 L100 0 L0 50 Z" />
        <path fill="currentColor" opacity="0.8" d="M0 50 L50 50 L100 100 L0 50 Z" />
        <path fill="currentColor" d="M50 50 L100 0 L100 100 L50 50 Z" />
      </g>
    </svg>
  )
);
OrigameIcon.displayName = 'OrigameIcon';

export const AsteriskIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
  (props, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Keyboard outline */}
      <rect x="2" y="6" width="20" height="12" rx="2" />
      
      {/* Top row keys */}
      <rect x="4" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="6.5" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="9" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="11.5" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="14" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="16.5" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="19" y="8" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      
      {/* Middle row keys */}
      <rect x="4" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="6.5" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="9" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="11.5" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="14" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="16.5" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="19" y="10.5" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      
      {/* Bottom row keys */}
      <rect x="4" y="13" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="6.5" y="13" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      <rect x="9" y="13" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
      
      {/* Spacebar */}
      <rect x="11.5" y="13" width="7" height="1.5" rx="0.3" fill="currentColor" />
      
      <rect x="19" y="13" width="1.5" height="1.5" rx="0.3" fill="currentColor" />
    </svg>
  )
);
AsteriskIcon.displayName = 'AsteriskIcon';
