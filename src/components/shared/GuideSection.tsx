import React from 'react';
import { NeobrutalistCard } from './NeobrutalistCard';
import { cn } from '@/lib/utils';

interface GuideSectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  color?: 'white' | 'yellow' | 'pink' | 'cyan';
}

export function GuideSection({ id, title, children, className, color = 'white' }: GuideSectionProps) {
  const bgColors = {
    white: 'bg-white',
    yellow: 'bg-[#FFED4E]',
    pink: 'bg-[#FF006E]',
    cyan: 'bg-[#00F5FF]',
  };

  return (
    <section id={id} className={cn("mb-12 scroll-mt-24", className)}>
      <div className={cn("inline-block border-4 border-black border-b-0 px-6 py-2 font-black text-xl uppercase tracking-tight", bgColors[color])}>
        {title}
      </div>
      <NeobrutalistCard className={cn("rounded-none mt-0 pt-8", bgColors[color] !== 'bg-white' ? 'bg-white' : '')}>
        {children}
      </NeobrutalistCard>
    </section>
  );
}
