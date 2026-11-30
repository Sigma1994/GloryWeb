import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Feather,
  Globe2,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  GLORY_JOURNALS,
  PRACTICE_INFO,
  type JournalEntry,
} from '../data/practiceData';
import { SanctuaryImage } from './SanctuaryImage';

export function AboutSection() {
  const [activeJournal, setActiveJournal] = useState<JournalEntry | null>(null);

  useEffect(() => {
    if (!activeJournal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveJournal(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeJournal]);

  return (
    <section
      id="about"
      className="section-pad bg-[#F8F7F4]"
      aria-labelledby="about-heading"
    >
      <div className="container-sanctuary">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 columns: Sunlit Consultation Space + Concise Clinical Credentials */}
          <aside className="space-y-6 lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
              <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                <SanctuaryImage
                  src="/src/assets/images/kilimani_sanctuary_room_1796029930946.jpg"
                  alt="Sunlit therapy consultation space with two comfortable linen armchairs, warm mvule wood table, and eucalyptus greenery"
                  fallbackLabel="Nairobi Consultation Space"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-[0.875rem] text-[#3D4A45]">
                Private in-person sessions in Nairobi are arranged thoughtfully to suit your
                comfort and schedule, alongside flexible Zoom video calls.
              </figcaption>
            </figure>

            <div className="rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-6 shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
              <p className="mb-1.5 text-[0.8125rem] font-semibold tracking-[0.06em] text-[var(--accent-slate-blue)]">
                Clinical Standing &amp; Memberships
              </p>
              <h3 className="heading-card mb-4 text-[#1A2421]">
                {PRACTICE_INFO.practitionerName}
              </h3>

              <dl className="space-y-3.5 border-t border-[#DCD7CD] pt-4 text-[0.925rem]">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-slate-blue)]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Statutory Board</dt>
                    <dd className="text-[#3D4A45]">{PRACTICE_INFO.cpbNote}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-slate-blue)]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Professional Membership</dt>
                    <dd className="text-[#3D4A45]">{PRACTICE_INFO.associationNote}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F473E]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Approach</dt>
                    <dd className="text-[#3D4A45]">
                      CBT, Acceptance &amp; Commitment Therapy (ACT), and Trauma-Informed Care
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-slate-blue)]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1A2421]">Languages &amp; Format</dt>
                    <dd className="text-[#3D4A45]">
                      {PRACTICE_INFO.languages} <span aria-hidden="true">·</span> Nairobi &amp;
                      Zoom Calls
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>

          {/* Right 7 columns: First-person editorial bio (62ch measure) */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1F473E]">
              About Glory Odhiera
            </p>
            <h2 id="about-heading" className="heading-section mb-6 text-[#1A2421]">
              Warm clinical rigour, rooted in our lived Kenyan reality.
            </h2>

            <div className="space-y-5 text-[1.03125rem] leading-[1.7] text-[#3D4A45]">
              <p className="max-w-[62ch]">
                Karibu. I’m Glory Odhiera, a Psychologist and the founder of Glory to the Mind. My
                work is shaped around creating a calm, confidential sanctuary where adults, couples,
                and teams can breathe openly without fear of judgment or stigma.
              </p>
              <p className="max-w-[62ch]">
                Starting therapy in Kenya often comes with quiet hesitation, like wondering if your
                privacy will truly be guarded, or whether a therapist will genuinely understand the
                weight of extended family responsibilities, economic uncertainty, and high-pressure
                workplaces.
              </p>
              <p className="max-w-[62ch]">
                My practice blends evidence-based psychological frameworks (CBT, Acceptance &amp;
                Commitment Therapy, and Trauma-Informed Care) with deep cultural humility. Whether
                we meet over a private Zoom call or through a customized in-person arrangement in
                Nairobi, my goal is never to “fix” you; it is to walk alongside you with steady,
                practical tools so you can feel grounded in your own life.
              </p>
            </div>
          </div>
        </div>

        {/* Uncrowded Editorial Journal Index: 5 short personal notes from Glory */}
        <div
          id="journal"
          className="mt-14 grid grid-cols-1 gap-8 border-t border-[#DCD7CD] pt-12 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="mb-2 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold tracking-[0.06em] text-[var(--accent-ochre-deep)]">
              <Feather className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Glory’s Personal Journal</span>
            </p>
            <h3 className="font-serif-display mb-3 text-[1.5rem] font-medium leading-[1.25] text-[#1A2421]">
              Short, honest notes on the struggles we rarely say aloud.
            </h3>
            <p className="max-w-[38ch] text-[0.95rem] leading-[1.68] text-[#3D4A45]">
              Five brief reflections from Glory Odhiera on burnout, faith, family money pressure,
              silent distance at home, and late-night restlessness.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] shadow-[0_2px_12px_rgba(26,36,33,0.04)] lg:col-span-8">
            <ul className="divide-y divide-[#DCD7CD]">
              {GLORY_JOURNALS.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setActiveJournal(entry)}
                    className="group flex min-h-[48px] w-full flex-col gap-2 px-5 py-4 text-left transition-colors hover:bg-[#F8F7F4] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4.5 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[0.8rem] font-medium text-[#46544E]">
                        <span className="tabular-nums font-semibold text-[var(--accent-ochre-deep)]">
                          {entry.number}
                        </span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{entry.topic}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{entry.readTime}</span>
                      </p>
                      <p className="font-serif-display text-[1.0625rem] font-medium leading-[1.35] text-[#1A2421] transition-colors group-hover:text-[#1F473E]">
                        {entry.title}
                      </p>
                      <p className="mt-1 line-clamp-1 text-[0.875rem] text-[#3D4A45]">
                        {entry.hook}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.875rem] font-semibold text-[#1F473E] transition-colors group-hover:text-[var(--accent-terracotta-hover)]">
                      <span>Read Note</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Distraction-Free Reading Modal for Selected Journal Entry */}
      {activeJournal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2421]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveJournal(null);
          }}
        >
          <article className="max-h-[90vh] w-full max-w-[660px] overflow-y-auto rounded-2xl border border-[#DCD7CD] bg-[#F8F7F4] p-6 shadow-xl sm:p-9">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#DCD7CD] pb-4">
              <div>
                <p className="mb-1.5 text-[0.8125rem] font-medium text-[#46544E]">
                  <span className="font-semibold text-[var(--accent-ochre-deep)]">
                    Glory’s Journal {activeJournal.number}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeJournal.topic}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeJournal.readTime}</span>
                </p>
                <h3
                  id="journal-modal-title"
                  className="font-serif-display text-[1.4rem] font-medium leading-[1.28] text-[#1A2421] sm:text-[1.6rem]"
                >
                  {activeJournal.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveJournal(null)}
                aria-label="Close journal note"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] text-[#1A2421] transition-colors hover:bg-[#EFECE6] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <blockquote className="mb-6 rounded-xl border border-[var(--accent-ochre)]/30 bg-[var(--surface-ochre-wash)]/75 px-5 py-4 font-serif-display text-[1.0625rem] italic leading-[1.55] text-[#1A2421]">
              “{activeJournal.pullQuote}”
            </blockquote>

            <div className="space-y-4 text-[1rem] leading-[1.74] text-[#3D4A45]">
              {activeJournal.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[62ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] px-5 py-4">
              <p className="mb-1 text-[0.8125rem] font-semibold text-[#1F473E]">
                A Gentle Thought to Carry
              </p>
              <p className="text-[0.95rem] leading-[1.65] text-[#1A2421]">
                {activeJournal.closingNote}
              </p>
              <p className="mt-2 text-[0.875rem] font-medium text-[#46544E]">
                Written by {PRACTICE_INFO.practitionerName}, {PRACTICE_INFO.credentialTitle}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#DCD7CD] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={PRACTICE_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1E5E43] px-5 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#164A33]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Talk to Glory on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveJournal(null)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] px-5 py-2.5 text-[0.95rem] font-medium text-[#1A2421] transition-colors hover:bg-[#EFECE6] cursor-pointer"
              >
                Close Note
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
