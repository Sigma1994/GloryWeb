import { Quote, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/practiceData';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-pad bg-[#EFECE6]"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-sanctuary">
        <div className="mx-auto mb-12 max-w-[660px] text-center">
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[var(--accent-ochre-deep)]">
            In Clients’ Own Words
          </p>
          <h2 id="testimonials-heading" className="heading-section mb-4 text-[#1A2421]">
            What quiet progress feels like from the inside.
          </h2>
          <p className="mx-auto max-w-[56ch] text-[1rem] leading-[1.68] text-[#3D4A45]">
            Most people arrive unsure whether opening up will actually change anything. Here is how
            clients describe the shift after a few steady sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const accentBg =
              idx === 0
                ? 'bg-[#E4ECE8] text-[#1F473E]'
                : idx === 1
                  ? 'bg-[var(--surface-ochre-wash)] text-[var(--accent-ochre)]'
                  : 'bg-[#F8EAE5] text-[#943E27]';

            return (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-7 shadow-[0_2px_12px_rgba(26,36,33,0.04)] transition-colors duration-150 hover:border-[var(--accent-terracotta)]"
              >
                <div>
                  <div
                    className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg ${accentBg}`}
                    aria-hidden="true"
                  >
                    <Quote className="h-4 w-4" strokeWidth={1.8} />
                  </div>

                  <blockquote className="mb-7 text-[0.9875rem] leading-[1.72] text-[#3D4A45]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="border-t border-[#DCD7CD] pt-4">
                  <p className="font-serif-display text-[1.0625rem] font-medium text-[#1A2421]">
                    {item.initials}
                  </p>
                  <p className="mt-0.5 text-[0.84375rem] text-[#46544E]">
                    {item.contextPlaceholder}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#DCD7CD] bg-[#F8F7F4] px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="max-w-[62ch] text-[0.875rem] leading-[1.6] text-[#46544E]">
            To protect client privacy under clinical ethics, full names are never published; only
            anonymized initials are shared with client consent.
          </p>
          <a
            href="#booking"
            className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-[#943E27] whitespace-nowrap shrink-0 transition-colors hover:text-[#7A311E]"
          >
            <span>Book a 15-Min Intro Call</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
