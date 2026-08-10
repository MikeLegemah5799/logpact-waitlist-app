"use client";

import { useState, useCallback } from "react";
import { IconArrowRight, IconCheck, IconCopy } from "./icons";

type SuccessData = {
  queuePosition: number;
  referralLink: string;
};

export function WaitlistCard() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<SuccessData | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMsg(null);

      if (!email || !email.includes("@")) {
        setErrorMsg("Enter a valid email to continue");
        setStatus("error");
        return;
      }

      setStatus("submitting");

      // Pick up a ?ref= code from the URL if this visit came from someone
      // else's referral link.
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref");

      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, ref }),
        });
        const data = await res.json();

        if (!res.ok) {
          setErrorMsg(data.error ?? "Something went wrong. Please try again.");
          setStatus("error");
          return;
        }

        setSuccess({
          queuePosition: data.queuePosition,
          referralLink: data.referralLink,
        });
        setStatus("idle");
      } catch {
        setErrorMsg("Couldn't reach the server. Please try again.");
        setStatus("error");
      }
    },
    [email]
  );

  const copyReferralLink = useCallback(() => {
    if (!success) return;
    navigator.clipboard.writeText(success.referralLink).catch(() => { });
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }, [success]);

  return (
    <div
      className="relative mx-auto max-w-115 rounded-[20px] border border-white/90 bg-white/65 p-8.5
                 shadow-[0_30px_80px_-30px_rgba(15,22,38,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]
                 backdrop-blur-[18px]"
    >
      {!success ? (
        <form onSubmit={handleSubmit} noValidate>
          <div className="relative">
            <div
              aria-hidden
              className="animate-idle-pulse absolute -inset-0.5 rounded-xl bg-gradient-to-r from-brand-primary/40 to-tint-violet/40 blur-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder={errorMsg ?? "you@youremail.com"}
              className={`relative z-10 h-12.5 w-full rounded-[10px] border bg-white px-4 text-[14.5px]
                          text-ink placeholder:text-text-muted transition
                          focus:border-brand-primary focus:outline-none focus:ring-4 focus:ring-brand-primary/15
                          ${status === "error" ? "border-red-400 placeholder:text-red-400" : "border-surface-border"}`}
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-3 flex h-12.5 w-full items-center justify-center gap-2 rounded-[10px]
                       bg-gradient-to-br from-brand-primary to-brand-primary-dark text-[14.5px] font-medium text-white
                       shadow-[0_12px_30px_-12px_rgba(243,66,19,0.45)] transition
                       hover:-translate-y-px hover:shadow-[0_16px_36px_-12px_rgba(243,66,19,0.55)]
                       disabled:opacity-70"
          >
            {status === "submitting" ? "Securing your spot…" : "Secure My Early Access"}
            {status !== "submitting" && <IconArrowRight className="h-4 w-4" />}
          </button>

          <div className="mt-4.5 flex items-center justify-center gap-2.5">
            <div className="flex">
              {[
                ["JS", "#c1360f"],
                ["MC", "#5648c4"],
                ["RT", "#177a5a"],
              ].map(([initials, bg], i) => (
                <span
                  key={initials}
                  className="flex h-5.5 w-5.5 items-center justify-center rounded-full border-2 border-white text-[8px] font-medium text-white"
                  style={{ background: bg, marginLeft: i === 0 ? 0 : -7 }}
                >
                  {initials}
                </span>
              ))}
            </div>
            <span className="text-xs text-text-muted">340+ already on the list. No spam, ever</span>
          </div>
        </form>
      ) : (
        <div className="text-center">
          <div className="mx-auto mb-4.5 flex h-14 w-14 items-center justify-center rounded-2xl border border-tint-green/30 bg-tint-green-bg">
            <IconCheck className="h-6.5 w-6.5 text-tint-green" />
          </div>

          <p className="mb-1 text-[13px] text-text-muted">
            You&apos;re <strong className="text-[15px] font-medium text-ink">#{success.queuePosition.toLocaleString()}</strong> on the list
          </p>
          <h3 className="mb-2.5 text-xl font-medium text-ink">You&apos;re in. Now skip the line.</h3>
          <p className="mb-5.5 text-[13.5px] leading-relaxed text-text-secondary">
            We&apos;ll email you the moment your access is ready. Every friend who joins with
            your link moves you up the queue — and locks in the same 50% lifetime discount
            you just got.
          </p>

          <div className="mb-3.5 flex items-center gap-2 rounded-[10px] border border-surface-border bg-white py-1.5 pl-3.5 pr-1.5">
            <span className="flex-1 truncate text-left text-[12.5px] text-text-secondary">
              {success.referralLink.replace(/^https?:\/\//, "")}
            </span>
            <button
              onClick={copyReferralLink}
              className={`flex h-9 flex-shrink-0 items-center gap-1.5 rounded-[7px] px-3.5 text-[12.5px] font-medium transition
                          ${copied ? "bg-tint-green text-white" : "bg-ink text-white hover:bg-text-secondary"}`}
            >
              <IconCopy className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy link"}
            </button>
          </div>
          <p className="text-xs text-text-muted">Refer 3 friends and jump straight to the front of the queue.</p>
        </div>
      )}
    </div>
  );
}
