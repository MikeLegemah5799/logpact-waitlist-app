import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export function IconMedal(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="15" r="5" />
      <path d="M9 10.5 6 3h3l3 6 3-6h3l-3 7.5" />
    </svg>
  );
}

export function IconHourglass(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

export function IconRocket(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2c3 1 5.5 4 5.5 8.5-1 .5-2 1-3.5 1s-2.5-.5-3.5-1L9 21l-1-5-5-1 6.5-6.5c0-1.5.5-2.5 1-3.5C11 3.5 12 2 12 2Z" />
      <circle cx="13" cy="9" r="1.4" />
    </svg>
  );
}

export function IconDiscount(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 9h.01M15 15h.01M9 15 15 9" />
      <path d="M4 12c0-1 .3-1.5 1-2l1.3-1.3c.5-.5.7-.8 1-1.7L7.7 5.5C8 4.7 8.5 4 10 4h4c1.5 0 2 .7 2.3 1.5L16.7 7c.3.9.5 1.2 1 1.7L19 10c.7.5 1 1 1 2s-.3 1.5-1 2l-1.3 1.3c-.5.5-.7.8-1 1.7l-.4 1.5c-.3.8-.8 1.5-2.3 1.5h-4c-1.5 0-2-.7-2.3-1.5L7.3 17c-.3-.9-.5-1.2-1-1.7L5 14c-.7-.5-1-1-1-2Z" />
    </svg>
  );
}

export function IconUsers(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M16 4.3c1.4.5 2.4 1.8 2.4 3.4 0 1.6-1 2.9-2.4 3.4M19 14.8c2 .6 3.5 2.4 3.5 4.7" />
    </svg>
  );
}

export function IconPlug(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0V8Z" />
      <path d="M12 16v5" />
    </svg>
  );
}

export function IconTarget(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconFileText(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconBrandLinkedin(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.5 10.5v6M7.5 7.8v.01M11.5 16.5v-3.5c0-1.2.8-2 2-2s2 .8 2 2v3.5M11.5 10.5v6" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function IconBrandX(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M4 4l7 8.5L4.3 20H6l5.8-6.4L16 20h4l-7.4-8.9L19.5 4H18l-5.3 5.9L8 4H4Z" />
    </svg>
  );
}

export function IconBrandInstagram(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconBrandThreads(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3c-5 0-7.5 3.3-7.5 9s2.5 9 7.5 9c4 0 6.5-2 6.9-5.2.4-3.3-1.6-5-4.4-5.3-2.6-.3-4.3.6-4.3 2.3 0 1.3 1.2 2 2.6 1.9 2.2-.2 3.3-1.9 3.3-4.4 0-3.6-2-5.6-5-5.8" />
    </svg>
  );
}
