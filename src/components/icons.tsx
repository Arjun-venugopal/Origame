
import React from 'react';

export const OrigamiBirdIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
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
          d="M 40 40 L 80 20 L 70 50 Z"
          fill="hsl(207 97% 49%)"
        />
        <path
          data-shape="black-base"
          d="M 40 40 L 70 50 L 50 80 L 20 70 Z"
          fill="hsl(var(--foreground))"
        />
        <path
          data-shape="outline"
          d="M 20 70 L 40 40 L 80 20 L 70 50 L 50 80 Z"
          stroke="hsl(var(--foreground))"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  )
);
OrigamiBirdIcon.displayName = 'OrigamiBirdIcon';


export const AsteriskIcon = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
    (props, ref) => (
      <svg
        ref={ref}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <path
          d="M12 2V22M22 12H2M19.07 4.93L4.93 19.07M19.07 19.07L4.93 4.93"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  );
AsteriskIcon.displayName = 'AsteriskIcon';
