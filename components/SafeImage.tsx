'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  aspectClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={cn(
          'w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-surface via-primary-container to-steel-accent/40 text-pale-steel p-4 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-9 h-9 text-secondary-container/80 mb-2 shrink-0" />
        <span className="text-xs font-medium text-pure-white/80 line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn('object-cover', className)}
      />
    </div>
  );
}
