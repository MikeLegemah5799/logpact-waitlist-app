import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-surface-border py-6.5 sm:flex-row">
      <span className="text-[12.5px] text-text-muted">© 2026 LogPact</span>
      <SocialIcons />
    </footer>
  );
}
