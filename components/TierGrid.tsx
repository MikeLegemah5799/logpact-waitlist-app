import { IconRocket, IconDiscount, IconUsers } from "./icons";
import type { ComponentType, SVGProps } from "react";

const tiers: {
  num: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
}[] = [
    {
      num: "TIER 1",
      Icon: IconRocket,
      title: "Early beta access",
      body: "Skip the public launch queue entirely. Start logging wins the moment your invite lands, weeks before everyone else.",
    },
    {
      num: "TIER 2",
      Icon: IconDiscount,
      title: "50% lifetime discount",
      body: "Lock in half off Pro, forever even after pricing goes up for everyone who joins after launch.",
    },
    {
      num: "TIER 3",
      Icon: IconUsers,
      title: "Founder office hours",
      body: "The first 100 members get a standing invite to a live monthly call with the founders to give direct input on the roadmap.",
    },
  ];

export function TierGrid() {
  return (
    <section className="mb-27.5">
      <h2 className="mb-2.5 text-center text-[28px] font-medium tracking-tight text-ink">
        What joining early actually gets you
      </h2>
      <p className="mb-11 text-center text-[14.5px] text-text-muted">
        No gimmicks. Three concrete perks, locked in the moment you sign up.
      </p>

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
        {tiers.map(({ num, Icon, title, body }) => (
          <div
            key={num}
            className="rounded-2xl border border-surface-border bg-white p-6.5 transition
                       hover:-translate-y-0.75 hover:border-brand-primary hover:shadow-[0_16px_34px_-18px_rgba(243,66,19,0.25)]"
          >
            <div className="mb-3.5 text-[11px] font-medium tracking-wide text-brand-primary">{num}</div>
            <div className="mb-4 flex h-9.5 w-9.5 items-center justify-center rounded-[11px] bg-tint-orange-bg">
              <Icon className="h-4.75 w-4.75 text-brand-primary" />
            </div>
            <div className="mb-2 text-base font-medium text-ink">{title}</div>
            <p className="text-[13px] leading-relaxed text-text-secondary">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
