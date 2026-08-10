const faqs = [
  {
    q: "When do I get access?",
    a: "We're opening in waves, starting with the first people who joined. The sooner you're on the list, and the more people you refer, the sooner your invite lands.",
  },
  {
    q: "Is it free to join the waitlist?",
    a: "Completely free. Joining costs nothing, and it locks in your discount whether or not you ever decide to upgrade.",
  },
  {
    q: "Can I invite my team?",
    a: "Yes. Every person you refer moves you up the queue, and they get the same early-access perks you did, right from their first day.",
  },
];

export function FaqAccordion() {
  return (
    <section className="mx-auto mb-25 max-w-160">
      <h2 className="mb-2 text-center text-[28px] font-medium tracking-tight text-ink">
        Quick questions
      </h2>
      <p className="mb-5 text-center text-[14.5px] text-text-muted">
        Nothing sneaky. Here&apos;s exactly how it works.
      </p>

      <div>
        {faqs.map((item, i) => (
          <details key={item.q} className="group border-b border-surface-border" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between py-4.75 text-[15px] font-medium text-ink marker:content-none group-open:text-brand-primary">
              {item.q}
              <span className="flex-shrink-0 text-text-muted transition-transform duration-150 group-open:rotate-45 group-open:text-brand-primary">
                +
              </span>
            </summary>
            <div className="pb-5 text-[13.5px] leading-relaxed text-text-secondary">{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
