import { Resend } from "resend";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY env var.");
  }
  return new Resend(apiKey);
}

/**
 * Sends the "you're on the list" confirmation email with the person's
 * queue position and their personal referral link.
 *
 * This is intentionally fire-and-forget from the caller's perspective in
 * terms of blocking the response, but errors are still thrown here so the
 * API route can log them — a failed email should not silently disappear,
 * but it also should not block the person from seeing their success
 * screen (see the route handler for how this is awaited).
 */
export async function sendWaitlistConfirmation(params: {
  email: string;
  queuePosition: number;
  referralLink: string;
}) {
  const { email, queuePosition, referralLink } = params;
  const fromAddress = process.env.RESEND_FROM_EMAIL ?? "LogPact <hello@logpact.com>";
  const resend = getResendClient();

  await resend.emails.send({
    from: fromAddress,
    to: email,
    subject: `You're #${queuePosition.toLocaleString()} on the LogPact waitlist`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; color: #171310;">
        <p style="font-size: 13px; color: #9a9d9f; margin: 0 0 4px;">You're on the list</p>
        <h1 style="font-size: 22px; font-weight: 600; margin: 0 0 16px;">
          #${queuePosition.toLocaleString()} in line
        </h1>
        <p style="font-size: 14px; line-height: 1.6; color: #3d4045; margin: 0 0 20px;">
          We'll email you the moment your access is ready. Want in sooner?
          Every friend who joins using your link below moves you up the
          queue, and locks in the same early-access perks you just got.
        </p>
        <div style="background: #f7f6f2; border: 1px solid #e7e5df; border-radius: 10px; padding: 14px 16px; margin-bottom: 20px; word-break: break-all;">
          <span style="font-size: 13px; color: #3d4045;">${referralLink}</span>
        </div>
        <p style="font-size: 12px; color: #9a9d9f; line-height: 1.6;">
          No spam, ever. If this wasn't you, you can ignore this email.
        </p>
      </div>
    `,
  });
}
