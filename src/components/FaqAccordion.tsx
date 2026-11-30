import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/practiceData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="section-pad bg-[#EFECE6]"
      aria-labelledby="faq-heading"
    >
      <div className="container-sanctuary">
        <div className="mx-auto max-w-[780px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[var(--accent-slate-blue)]">
              Common Questions
            </p>
            <h2 id="faq-heading" className="heading-section text-[#1A2421]">
              Answers before you book
            </h2>
          </div>

          <div className="divide-y divide-[#DCD7CD] rounded-xl border border-[var(--accent-slate-blue)]/20 bg-[#FFFFFF] shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-btn-${item.id}`;

              return (
                <div key={item.id} className="px-6 py-1 sm:px-7">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-[1.03125rem] font-semibold leading-[1.4] text-[#1A2421] transition-colors hover:text-[var(--accent-slate-blue)] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isOpen
                            ? 'border-[var(--accent-slate-blue)]/30 bg-[var(--surface-sky-blue)]/70 text-[var(--accent-slate-blue)]'
                            : 'border-transparent bg-[#F8F7F4] text-[var(--accent-slate-blue)]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen ? 'true' : 'false'}
                    className="accordion-panel"
                  >
                    <div className="accordion-panel-inner">
                      <p className="max-w-[64ch] pb-6 text-[0.96875rem] leading-[1.7] text-[#3D4A45]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
