import { IconHourglass } from "./icons";
import { WaitlistCard } from "./WaitlistCard";

export function Hero() {
  return (
    <div className="pb-5 pt-16 text-center">
      <span className="mb-6 inline-flex items-center gap-1.75 rounded-full border border-tint-orange-text/20 bg-tint-orange-bg px-3.5 py-1.5 text-xs font-medium text-tint-orange-text">
        <IconHourglass className="h-3.25 w-3.25" />
        Early access, opening in waves
      </span>

      <h1 className="mx-auto mb-4.5 max-w-170 text-[36px] font-medium leading-[1.1] tracking-tight text-ink sm:text-[50px]">
        Be first in line for the <span className="text-brand-primary">career record</span> that
        writes your promo case for you
      </h1>

      <p className="mx-auto mb-10 max-w-120 text-[17px] leading-relaxed text-text-secondary">
        Limited beta slots available. Join now to lock in early access and 50% off, before
        we ever charge a cent.
      </p>

      <WaitlistCard />
    </div>
  );
}
