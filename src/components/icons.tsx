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
      <path d="M12 2v20" />
      <path d="M4 8l16 8" />
      <path d="M4 16l16-8" />
    </svg>
  )
);
AsteriskIcon.displayName = 'AsteriskIcon';

export const AwardIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
  (props, ref) => (
    <svg 
      ref={ref}
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <path 
          id="circlePath"
          d="
            M 10, 50
            a 40,40 0 1,1 80,0
            40,40 0 1,1 -80,0
          "
        />
      </defs>
      <g fill="currentColor">
        <use href="#circlePath" fill="none" />
        <text>
          <textPath href="#circlePath" startOffset="0%" style={{ fontSize: '13px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
            Award Winning Interior
          </textPath>
          <textPath href="#circlePath" startOffset="60%" style={{ fontSize: '13px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
            Since 2002
          </textPath>
        </text>
        <g transform="translate(50, 50)">
          <path d="M-8.32,1.25 L-2.6,10.0 L6.88,-5.0 L-0.32,-5.0 L-4.4,-0.64 L-8.32,1.25 Z M9.38,6.25 L2.5,12.5 L6.25,-8.75 L0.0,-3.75 L9.38,6.25 Z" fill="hsl(var(--accent))" transform="scale(1.5)" />
        </g>
      </g>
    </svg>
  )
);
AwardIcon.displayName = 'AwardIcon';
