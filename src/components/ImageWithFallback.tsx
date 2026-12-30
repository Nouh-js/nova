import { useState, type ReactNode } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackIcon?: ReactNode;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackIcon,
  fallbackLabel,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF3FA] via-[#F7F9FC] to-[#E2ECF7] text-[#1455A3] ${containerClassName}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1455A3] shadow-sm">
          {fallbackIcon ?? <ImageOff className="h-5 w-5" aria-hidden="true" />}
        </div>
        {fallbackLabel ? (
          <span className="px-4 text-center text-sm font-medium text-[#0B1F3A]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F7F9FC] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
