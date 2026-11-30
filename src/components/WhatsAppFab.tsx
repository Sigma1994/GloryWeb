import { useEffect, useState } from 'react';
import { PRACTICE_INFO } from '../data/practiceData';

export function WhatsAppFab() {
  const [mobileBarVisible, setMobileBarVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setMobileBarVisible(window.scrollY > 320);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href={PRACTICE_INFO.whatsappDefaultUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with Gloria Odhiera (${PRACTICE_INFO.whatsappNumberDisplay})`}
      title={`WhatsApp ${PRACTICE_INFO.whatsappNumberDisplay}`}
      className={`fixed right-4 z-40 inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#1E5E43] text-white shadow-[0_6px_20px_rgba(26,36,33,0.18)] transition-[bottom,background-color,box-shadow] duration-200 hover:bg-[#164A33] hover:shadow-[0_8px_24px_rgba(26,36,33,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F473E] sm:right-6 sm:px-4 ${
        mobileBarVisible ? 'bottom-[70px] md:bottom-6' : 'bottom-4 md:bottom-6'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.88 11.88 0 0 0 5.78 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.47-4.45 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
          fill="currentColor"
        />
      </svg>
      <span className="hidden text-[0.875rem] font-semibold tracking-[0.01em] whitespace-nowrap sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
