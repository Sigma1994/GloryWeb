import { useEffect, useState } from 'react';
import { BookOpen, Play, Pause, RotateCcw, X, ArrowRight } from 'lucide-react';
import {
  WELLNESS_RESOURCES,
  type ResourceCategory,
  type WellnessResource,
  type ServiceOptionValue,
} from '../data/practiceData';
import { SanctuaryImage } from './SanctuaryImage';

const CATEGORIES: { label: string; value: ResourceCategory }[] = [
  { label: 'All Resources', value: 'all' },
  { label: 'Anxiety & Grounding', value: 'Anxiety & Grounding' },
  { label: 'Burnout & Boundaries', value: 'Burnout & Boundaries' },
  { label: 'Relationships', value: 'Relationships' },
  { label: 'Grief & Transitions', value: 'Grief & Transitions' },
];

type BreathPatternKey = 'box' | 'calm';

interface BreathPhase {
  label: string;
  seconds: number;
}

const BREATH_PATTERNS: Record<
  BreathPatternKey,
  { name: string; subtitle: string; phases: BreathPhase[] }
> = {
  box: {
    name: 'Box Breathing (4-4-4-4)',
    subtitle: 'Steadies acute racing thoughts before meetings or sleep',
    phases: [
      { label: 'Inhale gently', seconds: 4 },
      { label: 'Hold softly', seconds: 4 },
      { label: 'Exhale slowly', seconds: 4 },
      { label: 'Rest empty', seconds: 4 },
    ],
  },
  calm: {
    name: 'Long Exhale (4-7-8)',
    subtitle: 'Engages parasympathetic calming during late-night anxiety',
    phases: [
      { label: 'Inhale through nose', seconds: 4 },
      { label: 'Hold gently', seconds: 7 },
      { label: 'Exhale steadily', seconds: 8 },
    ],
  },
};

interface WellnessResourcesProps {
  onSelectService: (service: ServiceOptionValue) => void;
}

export function WellnessResources({ onSelectService }: WellnessResourcesProps) {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('all');
  const [activeResource, setActiveResource] = useState<WellnessResource | null>(null);

  // Interactive breathing pacer state
  const [patternKey, setPatternKey] = useState<BreathPatternKey>('box');
  const [isBreathing, setIsBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PATTERNS.box.phases[0].seconds);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  const currentPattern = BREATH_PATTERNS[patternKey];
  const currentPhase = currentPattern.phases[phaseIndex] ?? currentPattern.phases[0];

  useEffect(() => {
    if (!isBreathing) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = (phaseIndex + 1) % currentPattern.phases.length;
        if (nextIdx === 0) {
          setCyclesCompleted((c) => c + 1);
        }
        setPhaseIndex(nextIdx);
        return currentPattern.phases[nextIdx].seconds;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isBreathing, phaseIndex, currentPattern]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeResource) {
        setActiveResource(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeResource]);

  const handlePatternChange = (key: BreathPatternKey) => {
    setPatternKey(key);
    setIsBreathing(false);
    setPhaseIndex(0);
    setSecondsLeft(BREATH_PATTERNS[key].phases[0].seconds);
    setCyclesCompleted(0);
  };

  const handleResetBreath = () => {
    setIsBreathing(false);
    setPhaseIndex(0);
    setSecondsLeft(currentPattern.phases[0].seconds);
    setCyclesCompleted(0);
  };

  const filteredResources =
    selectedCategory === 'all'
      ? WELLNESS_RESOURCES
      : WELLNESS_RESOURCES.filter((r) => r.category === selectedCategory);

  const handleBookFromResource = () => {
    setActiveResource(null);
    onSelectService('Free 15-Min Intro Call');
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="resources"
      className="section-pad bg-[#EFECE6]"
      aria-labelledby="resources-heading"
    >
      <div className="container-sanctuary">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-[#1F473E]">
              Mental Wellness Resources
            </p>
            <h2 id="resources-heading" className="heading-section mb-3 text-[#1A2421]">
              Grounded guides and nervous-system tools you can use tonight.
            </h2>
            <p className="max-w-[58ch] text-[1rem] leading-[1.68] text-[#3D4A45]">
              Practical, culturally grounded psychoeducation written by Glory Odhiera to support
              you between sessions or while deciding if therapy is your next step.
            </p>
          </div>
        </div>

        {/* Guided Grounding Breath Pacer */}
        <div className="mb-12 rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-6 shadow-[0_2px_12px_rgba(26,36,33,0.04)] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-1.5 text-[0.8125rem] font-semibold text-[var(--accent-ochre-deep)]">
                Interactive Grounding Practice
              </p>
              <h3 className="heading-card mb-2 text-[#1A2421]">{currentPattern.name}</h3>
              <p className="mb-5 max-w-[54ch] text-[0.95rem] leading-[1.65] text-[#3D4A45]">
                {currentPattern.subtitle}
              </p>

              {/* Pattern Switcher */}
              <div
                className="mb-5 inline-flex flex-wrap gap-1.5 rounded-lg bg-[#EFECE6] p-1"
                role="group"
                aria-label="Breathing pace pattern"
              >
                <button
                  type="button"
                  onClick={() => handlePatternChange('box')}
                  className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    patternKey === 'box'
                      ? 'bg-[#FFFFFF] text-[#1A2421] shadow-xs'
                      : 'text-[#3D4A45] hover:text-[#1A2421]'
                  }`}
                >
                  Box Breathing (4-4-4-4)
                </button>
                <button
                  type="button"
                  onClick={() => handlePatternChange('calm')}
                  className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-[0.875rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    patternKey === 'calm'
                      ? 'bg-[#FFFFFF] text-[#1A2421] shadow-xs'
                      : 'text-[#3D4A45] hover:text-[#1A2421]'
                  }`}
                >
                  Calm Exhale (4-7-8)
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsBreathing((b) => !b)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1F473E] px-5 py-2.5 text-[0.9375rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#15332C] cursor-pointer"
                >
                  {isBreathing ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Pause Pacer</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>{cyclesCompleted > 0 || phaseIndex > 0 ? 'Resume' : 'Start 1-Minute Reset'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetBreath}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--accent-slate-blue)]/25 bg-[#FFFFFF] px-4 py-2.5 text-[0.9375rem] font-medium text-[var(--accent-slate-blue)] whitespace-nowrap transition-colors hover:border-[var(--accent-slate-blue)]/50 hover:bg-[var(--surface-sky-blue)]/45 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Pacer Readout */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--accent-slate-blue)]/25 bg-[var(--surface-sky-blue)]/45 px-6 py-7 text-center lg:col-span-5">
              <div
                className={`mb-3 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 transition-transform duration-700 ${
                  isBreathing && phaseIndex === 0
                    ? 'scale-105 border-[var(--accent-ochre)] bg-[var(--surface-ochre-wash)]'
                    : isBreathing
                      ? 'scale-100 border-[var(--accent-slate-blue)] bg-[#FFFFFF]'
                      : 'scale-100 border-[var(--accent-slate-blue-soft)] bg-[#FFFFFF]'
                }`}
              >
                <span className="tabular-nums font-serif-display text-[2.25rem] font-medium leading-none text-[#1A2421]">
                  {secondsLeft}
                </span>
                <span className="mt-1 text-[0.75rem] font-medium text-[#46544E]">seconds</span>
              </div>
              <p className="text-[1.05rem] font-semibold text-[#1A2421]" aria-live="polite">
                {isBreathing ? currentPhase.label : 'Ready when you are'}
              </p>
              <p className="tabular-nums mt-1 text-[0.875rem] text-[#46544E]">
                Cycles completed: {cyclesCompleted}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter mental wellness guides by topic"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.value)}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-[0.9rem] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F473E] text-white'
                    : 'border border-[#DCD7CD] bg-[#FFFFFF] text-[#3D4A45] hover:border-[#BFB7A9] hover:text-[#1A2421]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => (
            <article
              key={resource.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] shadow-[0_2px_12px_rgba(26,36,33,0.04)] transition-colors duration-150 hover:border-[var(--accent-slate-blue-soft)]"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden border-b border-[#DCD7CD] bg-[#EFECE6]">
                  <SanctuaryImage
                    src={resource.imageUrl}
                    alt={resource.imageAlt}
                    fallbackLabel={resource.category}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 pb-0 sm:p-7 sm:pb-0">
                  <p className="mb-2.5 text-[0.8125rem] font-medium text-[#46544E]">
                    <span
                      className={
                        resource.category === 'Anxiety & Grounding' ||
                        resource.category === 'Grief & Transitions'
                          ? 'text-[var(--accent-slate-blue)]'
                          : 'text-[var(--accent-ochre-deep)]'
                      }
                    >
                      {resource.category}
                    </span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{resource.readTime}</span>
                  </p>
                  <h3 className="heading-card mb-2.5 text-[#1A2421]">{resource.title}</h3>
                  <p className="mb-5 text-[0.95rem] leading-[1.65] text-[#3D4A45]">
                    {resource.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <button
                  type="button"
                  onClick={() => setActiveResource(resource)}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-[#1F473E] transition-colors hover:text-[var(--accent-terracotta-hover)] cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Full Guide</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Reading Drawer / Modal for Selected Resource */}
      {activeResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2421]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveResource(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-[#DCD7CD] bg-[#F8F7F4] p-6 shadow-xl sm:p-9">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#DCD7CD] pb-4">
              <div>
                <p className="mb-1.5 text-[0.8125rem] font-medium text-[#46544E]">
                  {activeResource.category} <span aria-hidden="true">·</span> {activeResource.readTime}
                </p>
                <h3 id="resource-modal-title" className="heading-card text-[#1A2421]">
                  {activeResource.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveResource(null)}
                aria-label="Close resource guide"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] text-[#1A2421] transition-colors hover:bg-[#EFECE6] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-[#DCD7CD] bg-[#EFECE6]">
              <SanctuaryImage
                src={activeResource.imageUrl}
                alt={activeResource.imageAlt}
                fallbackLabel={activeResource.category}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-4 text-[1rem] leading-[1.7] text-[#3D4A45]">
              {activeResource.bodyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[62ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-[#DCD7CD] bg-[#FFFFFF] p-5">
              <p className="mb-2.5 text-[0.9rem] font-semibold text-[#1A2421]">
                Practical Takeaways
              </p>
              <ul className="space-y-2 text-[0.9375rem] leading-[1.6] text-[#3D4A45]">
                {activeResource.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F473E]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--accent-ochre)]/30 bg-[var(--surface-ochre-wash)] p-5">
              <p className="mb-1 text-[0.8125rem] font-semibold text-[var(--accent-ochre-deep)]">
                Quiet Journal Prompt
              </p>
              <p className="font-serif-display text-[1.0625rem] italic text-[#1A2421]">
                “{activeResource.reflectionPrompt}”
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-[#DCD7CD] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBookFromResource}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#943E27] px-5 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#7A311E] cursor-pointer"
              >
                <span>Discuss This in a Free 15-Min Intro Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#DCD7CD] bg-[#FFFFFF] px-5 py-2.5 text-[0.95rem] font-medium text-[#1A2421] transition-colors hover:bg-[#EFECE6] cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
