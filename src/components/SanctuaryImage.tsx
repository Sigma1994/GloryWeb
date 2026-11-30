import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SanctuaryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SanctuaryImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: SanctuaryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7EEDB] via-[#EFECE6] to-[#E4ECE8] p-6 text-center"
      >
        <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/80 text-[#1F473E]">
          <Leaf className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <p className="font-serif-display text-[0.95rem] text-[#3D4A45]">{fallbackLabel}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
