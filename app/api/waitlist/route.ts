import { NextRequest, NextResponse } from "next/server";
import {
  createWaitlistEntry,
  findByEmail,
  findByReferralCode,
  bumpReferrerPosition,
} from "@/lib/appwrite";
import { sendWaitlistConfirmation } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: { email?: string; ref?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = body.email?.trim();
  const refCode = body.ref?.trim() || null;

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    // Idempotent: if this email already signed up, return their existing
    // position rather than creating a duplicate entry.
    const existing = await findByEmail(email);
    if (existing) {
      const referralLink = `${siteUrl()}/r/${existing.referralCode}`;
      return NextResponse.json({
        queuePosition: existing.queuePosition,
        referralLink,
        alreadyOnList: true,
      });
    }

    // Resolve the referrer, if a ref code was passed, before creating the
    // new entry — we need their email to bump their position afterward.
    let referrer = null;
    if (refCode) {
      referrer = await findByReferralCode(refCode);
    }

    const entry = await createWaitlistEntry(email, refCode);
    const referralLink = `${siteUrl()}/r/${entry.referralCode}`;

    if (referrer) {
      // Don't let a referral-bump failure block the signup response.
      bumpReferrerPosition(referrer.email).catch((err) =>
        console.error("Failed to bump referrer position:", err)
      );
    }

    // Same reasoning for email: send it, but don't make the person wait on
    // email delivery to see their success screen. Log failures instead of
    // surfacing them as a failed signup — the signup itself succeeded.
    sendWaitlistConfirmation({
      email: entry.email,
      queuePosition: entry.queuePosition,
      referralLink,
    }).catch((err) => console.error("Failed to send confirmation email:", err));

    return NextResponse.json({
      queuePosition: entry.queuePosition,
      referralLink,
      alreadyOnList: false,
    });
  } catch (err) {
    console.error("Waitlist signup failed:", err);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again." },
      { status: 500 }
    );
  }
}

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
