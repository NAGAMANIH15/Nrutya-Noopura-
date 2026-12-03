import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ kicker, title, subtitle }) => (
  <header className="border-b border-[#E5DDD0] pb-6 mb-10">
    {kicker && (
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#92400E]">
        {kicker}
      </p>
    )}
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="font-serif text-lg italic text-[#57534E] md:text-right">{subtitle}</p>
      )}
    </div>
  </header>
);
