import { IconBrandLinkedin, IconBrandX, IconBrandInstagram, IconBrandThreads } from "./icons";

const links = [
  { href: "https://www.linkedin.com/company/logpact/", label: "LinkedIn", Icon: IconBrandLinkedin },
  { href: "https://x.com/getlogpact", label: "X", Icon: IconBrandX },
  { href: "https://www.instagram.com/logpact/", label: "Instagram", Icon: IconBrandInstagram },
  { href: "https://www.threads.com/@logpact", label: "Threads", Icon: IconBrandThreads },
];

export function SocialIcons() {
  return (
    <div className="flex gap-2.5">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-surface-border bg-white text-brand-primary transition hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-primary hover:text-white"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
