import Image from "next/image";
import { getWaitlistCount } from "@/lib/appwrite";

/**
 * Total beta capacity for this launch wave. Adjust as needed — this is a
 * simple constant rather than something stored in Appwrite, since it's a
 * business decision, not user data.
 */
const TOTAL_BETA_CAPACITY = 500;

export async function Header() {
  let slotsLeft: number | null = null;

  try {
    const count = await getWaitlistCount();
    slotsLeft = Math.max(0, TOTAL_BETA_CAPACITY - count);
  } catch (err) {
    // If Appwrite env vars aren't configured yet (e.g. local dev before
    // setup), fail quietly rather than crashing the whole page — the
    // badge just won't render its live count.
    console.error("Could not fetch waitlist count:", err);
  }

  return (
    <div className="flex items-center justify-between py-6.5">
      <Image
        src="/logpact-lockup.svg"
        alt="LogPact"
        width={320}
        height={94}
        className="h-6 w-auto"
        priority
      />

      {slotsLeft !== null && (
        <div className="flex items-center gap-2 rounded-full border border-surface-border bg-white py-1.5 pl-2.5 pr-3.5 text-[12.5px] font-medium text-text-secondary shadow-[0_4px_14px_-6px_rgba(15,22,38,0.08)]">
          <span className="relative h-1.75 w-1.75 flex-shrink-0 rounded-full bg-tint-green">
            <span className="absolute inset-[-4px] animate-pulse-ring rounded-full border-[1.5px] border-tint-green" />
          </span>
          Beta slots left:{" "}
          <strong className="font-medium text-ink">{slotsLeft.toLocaleString()}</strong>
        </div>
      )}
    </div>
  );
}
