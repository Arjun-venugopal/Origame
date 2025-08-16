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
