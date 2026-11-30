import { useState } from 'react';
import { PhoneCall, X } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-[#1A2421] text-[#F8F7F4]">
      <div className="container-sanctuary py-14 sm:py-16">
        {/* Mandatory Ethical Crisis Disclaimer Banner */}
        <div className="mb-12 rounded-xl border border-[#3D4A45] bg-[#15201D] p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#E4ECE8]" aria-hidden="true" />
            <div className="text-[0.9375rem] leading-[1.65] text-[#EFECE6]">
              <p className="font-semibold text-[#FFFFFF]">Emergency &amp; Crisis Support Notice</p>
              <p className="mt-1 max-w-[82ch] text-[#DCD7CD]">
                Glory to the Mind provides scheduled outpatient counselling and is not an emergency
                crisis service. If you or someone you know is in immediate danger or experiencing a
                mental health crisis in Kenya, please call{' '}
                <a
                  href="tel:+254722178177"
                  className="tabular-nums font-semibold text-[#FFFFFF] underline underline-offset-2"
                >
                  Befrienders Kenya (+254 722 178 177)
                </a>
                , the{' '}
                <a
                  href="tel:1199"
                  className="tabular-nums font-semibold text-[#FFFFFF] underline underline-offset-2"
                >
                  Kenya Red Cross Mental Health Helpline (1199)
                </a>
                , or visit your nearest hospital emergency department immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#3D4A45] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-7 w-7 shrink-0" />
              <p className="font-serif-display text-[1.35rem] font-medium text-[#FFFFFF]">
                {PRACTICE_INFO.practiceName}
              </p>
            </div>
            <p className="mt-2 max-w-[40ch] text-[0.9375rem] leading-[1.65] text-[#DCD7CD]">
              {PRACTICE_INFO.practitionerName}, {PRACTICE_INFO.credentialTitle}. Confidential
              therapy sessions and mental wellness resources in Nairobi and online via Zoom.
            </p>
            <p className="mt-3 text-[0.875rem] text-[#BFB7A9]">
              {PRACTICE_INFO.cpbNote} <span aria-hidden="true">·</span> {PRACTICE_INFO.associationNote}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 text-[0.875rem] font-semibold text-[#FFFFFF]">Quick Navigation</p>
            <ul className="space-y-2.5 text-[0.9375rem] text-[#DCD7CD]">
              <li>
                <a href="#who-i-help" className="hover:text-[#FFFFFF] hover:underline">
                  Who I Help
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFFFFF] hover:underline">
                  Services &amp; Transparent Fees
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#FFFFFF] hover:underline">
                  Mental Wellness Resources
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FFFFFF] hover:underline">
                  About Glory Odhiera
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FFFFFF] hover:underline">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-3 text-[0.875rem] font-semibold text-[#FFFFFF]">Connect</p>
            <ul className="space-y-2.5 text-[0.9375rem] text-[#DCD7CD]">
              <li>
                <a
                  href={PRACTICE_INFO.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#FFFFFF] hover:underline"
                >
                  WhatsApp: {PRACTICE_INFO.whatsappNumberDisplay} (Preferred)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PRACTICE_INFO.email}`}
                  className="hover:text-[#FFFFFF] hover:underline"
                >
                  Email: {PRACTICE_INFO.email}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#FFFFFF] hover:underline">
                  Book a 15-Min Intro Call
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="text-left hover:text-[#FFFFFF] hover:underline cursor-pointer"
                >
                  Privacy &amp; Data Protection Notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-[0.875rem] text-[#BFB7A9] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PRACTICE_INFO.practiceName} (glorytothemind.com). All
            rights reserved.
          </p>
          <p>Nairobi &amp; Online via Zoom</p>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2421]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="w-full max-w-[560px] rounded-2xl border border-[#DCD7CD] bg-[#F8F7F4] p-6 text-[#1A2421] shadow-xl sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#DCD7CD] pb-3">
              <h3 id="privacy-dialog-title" className="heading-card text-[#1A2421]">
                Privacy &amp; Clinical Confidentiality Notice
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy notice"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] text-[#1A2421] hover:bg-[#EFECE6] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3 text-[0.95rem] leading-[1.68] text-[#3D4A45]">
              <p>
                Glory to the Mind adheres strictly to clinical confidentiality standards under the
                Counsellors and Psychologists Act (No. 14 of 2014) and the Kenya Data Protection
                Act (2019).
              </p>
              <p>
                Contact details shared via our booking form or WhatsApp (+254 725 059 982) are used
                solely to respond to your consultation request and coordinate care. This site uses
                no third-party ad trackers or behavioural profiling cookies.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="min-h-[44px] rounded-lg bg-[#1F473E] px-5 py-2 text-[0.9375rem] font-semibold text-white hover:bg-[#15332C] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
