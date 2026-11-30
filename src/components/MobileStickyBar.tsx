import { useEffect, useState } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCD7CD] bg-[#F8F7F4]/95 px-3 py-1.5 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto grid max-w-[520px] grid-cols-2 gap-2.5">
        <a
          href="#booking"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#943E27] px-3 text-[0.9rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#7A311E]"
        >
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Intake</span>
        </a>
        <a
          href={PRACTICE_INFO.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1E5E43] px-3 text-[0.9rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#164A33]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
