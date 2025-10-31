import type { SVGProps } from 'react';

export function HeritageIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 20a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V9.3a1 1 0 0 0-.4-.8l-9-6.3a1 1 0 0 0-1.2 0l-9 6.3a1 1 0 0 0-.4.8V20Z" />
      <path d="M12 10v10" />
      <path d="M6 12v8" />
      <path d="M18 12v8" />
    </svg>
  );
}
