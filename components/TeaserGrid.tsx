import { IconPlug, IconTarget, IconFileText } from "./icons";
import type { ComponentType, SVGProps } from "react";

const teasers: {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
}[] = [
    {
      Icon: IconPlug,
      title: "Wins captured automatically",
      body: "Connect the tools you already use. We'll notice what's worth remembering.",
    },
    {
      Icon: IconTarget,
      title: "Mapped to your actual rubric",
      body: "Not a generic template. Tailored to the level you're actually going for.",
    },
    {
      Icon: IconFileText,
      title: "A case built while you work",
      body: "By the time review season hits, yours is already written.",
    },
  ];

export function TeaserGrid() {
  return (
    <section className="mb-27.5">
      <h2 className="mb-2.5 text-center text-[28px] font-medium tracking-tight text-ink">
        A preview, not the whole picture
      </h2>
      <p className="mb-11 text-center text-[14.5px] text-text-muted">
        Here&apos;s a glimpse of what&apos;s waiting behind the invite.
      </p>

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
        {teasers.map(({ Icon, title, body }) => (
          <div key={title} className="px-4 text-center">
            <div className="mx-auto mb-4.5 flex h-13 w-13 items-center justify-center rounded-2xl border border-surface-border bg-white shadow-[0_8px_20px_-12px_rgba(15,22,38,0.12)]">
              <Icon className="h-5.75 w-5.75 text-brand-primary" />
            </div>
            <div className="mb-2 text-[15px] font-medium text-ink">{title}</div>
            <p className="text-[13px] leading-relaxed text-text-secondary">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
