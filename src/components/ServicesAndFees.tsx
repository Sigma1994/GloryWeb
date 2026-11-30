import { Check, Wallet } from 'lucide-react';
import { SERVICE_TIERS, type ServiceOptionValue } from '../data/practiceData';

interface ServicesAndFeesProps {
  onSelectService: (service: ServiceOptionValue) => void;
}

export function ServicesAndFees({ onSelectService }: ServicesAndFeesProps) {
  const handleBookClick = (service: ServiceOptionValue) => {
    onSelectService(service);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="section-pad bg-[#F8F7F4]"
      aria-labelledby="services-heading"
    >
      <div className="container-sanctuary">
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1F473E]">
            Services &amp; Investment
          </p>
          <h2 id="services-heading" className="heading-section mb-4 text-[#1A2421]">
            Clear options. Transparent fees. No hidden surprises.
          </h2>
          <p className="mx-auto max-w-[58ch] text-[1rem] leading-[1.68] text-[#3D4A45]">
            Choose private Zoom video sessions from anywhere in Kenya and the diaspora, or flexible
            in-person arrangements tailored to suit you in Nairobi.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {SERVICE_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-xl bg-[#FFFFFF] p-7 shadow-[0_2px_12px_rgba(26,36,33,0.04)] transition-colors duration-150 ${
                tier.featured
                  ? 'border-2 border-[#1F473E]'
                  : 'border border-[#DCD7CD] hover:border-[var(--accent-slate-blue-soft)]'
              }`}
            >
              <div>
                <p className="mb-2 text-[0.8125rem] font-medium text-[#46544E]">
                  {tier.kicker}
                </p>
                <h3 className="heading-card mb-4 text-[#1A2421]">{tier.title}</h3>

                <div className="mb-6 border-b border-[#DCD7CD] pb-5">
                  <p className="tabular-nums font-serif-display text-[1.9rem] font-medium leading-tight text-[#1A2421]">
                    {tier.price}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-[#46544E]">{tier.unit}</p>
                </div>

                <ul className="mb-8 space-y-3.5 text-[0.95rem] leading-[1.55] text-[#3D4A45]">
                  {tier.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#1F473E]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleBookClick(tier.bookingValue)}
                className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-lg px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  tier.featured
                    ? 'bg-[#943E27] text-white hover:bg-[#7A311E]'
                    : 'border border-[var(--accent-slate-blue)] bg-[#FFFFFF] text-[var(--accent-slate-blue)] hover:border-[var(--accent-slate-blue-hover)] hover:bg-[var(--surface-sky-blue)]/55'
                }`}
              >
                {tier.ctaLabel}
              </button>
            </article>
          ))}
        </div>

        {/* Payment & Sliding-Scale Reassurance Bar */}
        <div className="mt-10 rounded-xl border border-[var(--accent-ochre)]/30 bg-[var(--surface-ochre-wash)] p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] text-[var(--accent-ochre)]">
              <Wallet className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div className="space-y-1.5 text-[0.95rem] leading-[1.65] text-[#1A2421]">
              <p className="font-semibold">
                Accepted Payments: M-Pesa Paybill / Till <span aria-hidden="true">·</span> Bank
                Transfer (PesaLink / EFT) <span aria-hidden="true">·</span> Official Invoices for
                Insurance Reimbursement
              </p>
              <p className="max-w-[74ch] text-[#3D4A45]">
                A limited number of reduced-fee sliding-scale slots are reserved each month for
                university students and clients experiencing financial hardship. Simply mention this
                in your intake note or WhatsApp message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
