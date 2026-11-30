import { EXPECT_STEPS } from '../data/practiceData';

export function WhatToExpect() {
  return (
    <section
      id="what-to-expect"
      className="section-pad bg-[#F8F7F4]"
      aria-labelledby="expect-heading"
    >
      <div className="container-sanctuary">
        <div className="mx-auto mb-12 max-w-[660px] text-center">
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1F473E]">
            The Process
          </p>
          <h2 id="expect-heading" className="heading-section text-[#1A2421]">
            What happens after you reach out?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {EXPECT_STEPS.map((step, index) => {
            const badgeClass =
              index === 0
                ? 'bg-[#E4ECE8] text-[#1F473E] border border-[#1F473E]/15'
                : index === 1
                  ? 'bg-[#F8EAE5] text-[#1A2421] border border-[var(--accent-terracotta)]'
                  : 'bg-[var(--surface-ochre-wash)] text-[var(--accent-ochre-deep)] border border-[var(--accent-ochre)]/45';

            return (
              <div key={step.number} className="relative flex flex-col">
                {/* Step numeral + subtle desktop connector line */}
                <div className="mb-5 flex items-center gap-4">
                  <span
                    className={`tabular-nums inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-serif-display text-[1.15rem] font-semibold ${badgeClass}`}
                  >
                    {step.number}
                  </span>
                  {index < EXPECT_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden h-[1px] flex-1 bg-[#DCD7CD] md:block"
                    />
                  )}
                </div>

              <h3 className="heading-card mb-1.5 text-[#1A2421]">{step.title}</h3>
              <p className="mb-3 text-[0.875rem] font-medium text-[#46544E]">{step.subtitle}</p>
              <p className="max-w-[44ch] text-[0.96875rem] leading-[1.68] text-[#3D4A45]">
                {step.description}
              </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
