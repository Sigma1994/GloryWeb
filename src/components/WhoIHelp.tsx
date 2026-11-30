import {
  Flame,
  Wind,
  HeartHandshake,
  Compass,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import { WHO_I_HELP_ITEMS, type ValidationItem } from '../data/practiceData';

function ValidationIcon({
  name,
  iconColorClass,
}: {
  name: ValidationItem['iconName'];
  iconColorClass: string;
}) {
  const props = {
    className: `h-5 w-5 ${iconColorClass}`,
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'flame':
      return <Flame {...props} />;
    case 'wind':
      return <Wind {...props} />;
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
  }
}

export function WhoIHelp() {
  return (
    <section
      id="who-i-help"
      className="section-pad bg-[#EFECE6]"
      aria-labelledby="who-i-help-heading"
    >
      <div className="container-sanctuary">
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[var(--accent-slate-blue)]">
            Who This Space Is For
          </p>
          <h2 id="who-i-help-heading" className="heading-section mb-4 text-[#1A2421]">
            You don’t have to reach a breaking point before asking for support.
          </h2>
          <p className="mx-auto max-w-[58ch] text-[1rem] leading-[1.68] text-[#3D4A45]">
            Therapy is not only for moments of acute crisis. Many clients reach out while still
            showing up at work and for loved ones, simply tired of carrying everything quietly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHO_I_HELP_ITEMS.map((item, idx) => {
            const chipTheme =
              idx % 3 === 1
                ? { bg: 'bg-[var(--surface-blue-wash)]', icon: 'text-[var(--accent-slate-blue)]' }
                : idx % 3 === 2
                  ? { bg: 'bg-[var(--surface-ochre-wash)]', icon: 'text-[var(--accent-ochre-deep)]' }
                  : { bg: 'bg-[#E4ECE8]', icon: 'text-[#1F473E]' };

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-7 shadow-[0_2px_12px_rgba(26,36,33,0.04)] transition-colors duration-150 hover:border-[var(--accent-slate-blue-soft)]"
              >
                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg ${chipTheme.bg}`}
                >
                  <ValidationIcon name={item.iconName} iconColorClass={chipTheme.icon} />
                </div>
                <h3 className="heading-card mb-2.5 text-[#1A2421]">{item.title}</h3>
                <p className="text-[0.96875rem] leading-[1.65] text-[#3D4A45]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
