import { useState } from 'react';
import { ShieldCheck, Lock, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';
import { SanctuaryImage } from './SanctuaryImage';

export function Hero() {
  const [backdropFailed, setBackdropFailed] = useState(false);

  return (
    <section
      id="top"
      className="section-pad relative overflow-hidden bg-[#F8F7F4]"
      aria-labelledby="hero-heading"
    >
      {/* Bright minimalist consultation space atmospheric backdrop */}
      {!backdropFailed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/src/assets/images/hero_consultation_backdrop_1796030119335.jpg"
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4]/95 via-[#F8F7F4]/88 to-[#F8F7F4]/72" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F8F7F4] to-transparent" />
        </div>
      )}

      <div className="container-sanctuary relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left 7 columns: Editorial headline, copy, CTAs, unboxed trust strip */}
        <div className="lg:col-span-7">
          <p className="mb-4 text-[0.875rem] font-semibold tracking-[0.04em] text-[#1F473E]">
            Nairobi &amp; Online Across Kenya <span aria-hidden="true">·</span> {PRACTICE_INFO.practitionerName}, {PRACTICE_INFO.credentialTitle}
          </p>

          <h1 id="hero-heading" className="heading-hero mb-6 text-[#1A2421]">
            A quiet, confidential space to untangle what feels too heavy to carry alone.
          </h1>

          <p className="mb-8 max-w-[60ch] text-[1.0625rem] leading-[1.68] text-[#3D4A45] sm:text-[1.125rem]">
            Evidence-based counselling psychology, therapy booking, and grounded mental wellness
            resources for adults, couples, and teams navigating anxiety, burnout, grief, and life
            transitions, available via private Zoom calls or tailored in-person arrangements in Nairobi.
          </p>

          <div className="mb-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#booking"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#943E27] px-5 py-3 text-[0.95rem] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7A311E] sm:px-6 sm:text-[1rem]"
            >
              <span>Request a 15-Min Intro Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PRACTICE_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#1E5E43] bg-[#FFFFFF] px-5 py-3 text-[0.95rem] font-semibold text-[#1E5E43] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E4ECE8] sm:px-6 sm:text-[1rem]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>

          {/* Unboxed micro-trust strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#DCD7CD] pt-6 text-[0.9rem] font-medium text-[#3D4A45]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--accent-slate-blue)]" strokeWidth={1.7} aria-hidden="true" />
              <span>CPB/MOH Counselors &amp; Psychologists Board</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Lock className="h-4 w-4 text-[var(--accent-slate-blue)]" strokeWidth={1.7} aria-hidden="true" />
              <span>100% Confidential</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--accent-slate-blue)]" strokeWidth={1.7} aria-hidden="true" />
              <span>Nairobi &amp; Online via Zoom</span>
            </span>
          </div>
        </div>

        {/* Right 5 columns: Warm Natural-Light Portrait Frame */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[400px]">
            {/* Subtle warm sunlit ochre & terracotta offset backdrop */}
            <div
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 inset-0 rounded-[20px] border border-[var(--accent-terracotta)]/45 bg-[var(--surface-ochre-wash)] sm:-bottom-3 sm:-right-3"
            />

            <figure className="relative overflow-hidden rounded-[20px] border border-[#DCD7CD] bg-[#FFFFFF] shadow-[0_2px_12px_rgba(26,36,33,0.04)]">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFECE6]">
                <SanctuaryImage
                  src="/src/assets/images/gloria_portrait_real.jpg"
                  alt="Glory Odhiera, Psychologist at Glory to the Mind in Nairobi"
                  loading="eager"
                  fallbackLabel="Glory Odhiera · Psychologist"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Editorial caption plate anchored cleanly beneath the portrait */}
              <figcaption className="border-t border-[#DCD7CD] bg-[#FFFFFF] px-5 py-4">
                <p className="font-serif-display text-[1.15rem] font-medium text-[#1A2421]">
                  {PRACTICE_INFO.practitionerName}
                </p>
                <p className="mt-0.5 text-[0.875rem] text-[#3D4A45]">
                  {PRACTICE_INFO.credentialTitle} <span aria-hidden="true">·</span>{' '}
                  {PRACTICE_INFO.practiceName}
                </p>
                <p className="mt-1 text-[0.8125rem] font-medium text-[var(--accent-ochre-deep)]">
                  English &amp; Kiswahili <span aria-hidden="true">·</span> Nairobi &amp; Online
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
