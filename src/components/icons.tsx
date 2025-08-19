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
        <path 
            data-shape="blue-wing"
            d="M 52.8 20.4 C 54.1 20.2 56.8 21.1 58.2 22.4 C 61.3 25.1 63.8 30.6 63.4 34.3 C 62.9 39.2 57.2 43.1 53.9 44.5 L 34.6 40.4 L 52.8 20.4 Z" 
            fill="hsl(var(--primary))" 
            opacity="0.8" 
        />
        <path 
            data-shape="black-base"
            d="M 34.6 40.4 L 53.9 44.5 L 43 54.1 L 34.6 40.4 Z" 
            fill="hsl(var(--foreground))" 
        />
        <path
          data-shape="outline"
          d="M 23.1 33.3 L 28.5 35.8 L 34.6 40.4 L 23.1 33.3 M 28.5 35.8 L 32.1 31.8 L 34.6 40.4 L 43 54.1 L 53.9 44.5 L 34.6 40.4 M 53.9 44.5 L 75.3 35.5 L 63.4 34.3 L 53.9 44.5 M 43 54.1 L 53.9 44.5 L 61.4 75.2 L 43 54.1"
          stroke="hsl(var(--foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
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
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M12 2v20" />
      <path d="M4.22 4.22l15.56 15.56" />
      <path d="M2 12h20" />
      <path d="M19.78 4.22L4.22 19.78" />
    </svg>
  )
);
AsteriskIcon.displayName = 'AsteriskIcon';
