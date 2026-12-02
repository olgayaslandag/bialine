'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BIALINE_LOGO_URL } from '@/lib/bialine-data';
import { cn } from '@/lib/utils';

interface BialineLogoProps {
  className?: string;
}

export function BialineLogo({ className }: BialineLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={cn(
          'text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0',
          className
        )}
      >
        BIALINE
      </span>
    );
  }

  return (
    <Image
      src={BIALINE_LOGO_URL}
      alt="Bialine Cephe Sistem Çözümleri"
      width={180}
      height={44}
      priority
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('h-7 lg:h-8 w-auto object-contain shrink-0', className)}
    />
  );
}
