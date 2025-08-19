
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
          d="M 50 48 L 59 30 L 78 45 L 50 58 Z"
          fill="hsl(var(--primary))"
          opacity="0.9"
        />
        <path
          data-shape="black-base"
          d="M 50 48 L 29 42 L 50 58 Z"
          fill="hsl(var(--foreground))"
        />
        <path
          data-shape="outline"
          d="M 29 42 L 38 38 L 50 48 L 78 45 L 50 58 L 54 85 L 68 60 M 50 48 L 29 42"
          stroke="hsl(var(--foreground))"
          strokeWidth="2"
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
