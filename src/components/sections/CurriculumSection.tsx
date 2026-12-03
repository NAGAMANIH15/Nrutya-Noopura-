import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CHINTANA_INITIATIVE,
  CURRICULUM_PHASES,
  GROWTH_AREAS,
  REPERTOIRE_TRACKS,
} from '../../data/brochureData';
import { EditorialImage } from '../EditorialImage';
import { SectionHeader } from '../SectionHeader';

export const CurriculumSection: React.FC = () => {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('all');

  const visiblePhases =
    selectedPhaseId === 'all'
      ? CURRICULUM_PHASES
      : CURRICULUM_PHASES.filter((phase) => phase.id === selectedPhaseId);

  return (
    <div className="space-y-14">
      <SectionHeader
        kicker="Pedagogy"
        title="Curriculum Structure"
        subtitle="12 Levels of Excellence across 4 Phases"
      />

      {/* Interactive Phase Filter Controls */}
      <div className="space-y-8">
        <div
          className="flex flex-wrap items-center gap-1.5 border border-[#E5DDD0] bg-[#F2ECE2] p-1.5"
          role="tablist"
          aria-label="Filter curriculum phases"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedPhaseId === 'all'}
            onClick={() => setSelectedPhaseId('all')}
            className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D] ${
              selectedPhaseId === 'all'
                ? 'bg-white text-[#7F1D1D] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            All 4 Phases (12 Levels)
          </button>

          {CURRICULUM_PHASES.map((phase) => {
            const isSelected = selectedPhaseId === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D] ${
                  isSelected
                    ? 'bg-white text-[#7F1D1D] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {phase.phaseNumber}: {phase.title}
              </button>
            );
          })}
        </div>

        {/* Phases Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visiblePhases.map((phase) => (
            <article
              key={phase.id}
              className="flex flex-col justify-between border border-[#E5DDD0] bg-white p-7"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#E5DDD0] pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#92400E]">
                      {phase.phaseNumber} · {phase.bracketLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                      {phase.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#57534E] tabular-nums">
                    {phase.levels.length} Levels
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{phase.summary}</p>

                <ol className="mt-6 divide-y divide-[#E5DDD0] border-t border-[#E5DDD0]">
                  {phase.levels.map((level) => (
                    <li
                      key={level.number}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-sm font-semibold text-[#7F1D1D] tabular-nums">
                          {level.number}
                        </span>
                        <span className="font-medium text-[#1C1917]">{level.name}</span>
                      </div>
                      {level.meaning && (
                        <span className="font-serif text-sm italic text-[#57534E]">
                          {level.meaning}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-5 border-t border-[#E5DDD0] pt-4 text-xs leading-relaxed text-[#57534E]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#92400E]">
                  Repertoire:{' '}
                </span>
                {phase.repertoire.join(' · ')}
              </p>
            </article>
          ))}
        </div>

        {/* First Five & Next Seven Repertoire Tracks */}
        <div className="grid gap-6 border border-[#E5DDD0] bg-white p-6 md:grid-cols-2">
          {REPERTOIRE_TRACKS.map((track) => (
            <div key={track.title}>
              <h4 className="font-serif text-xl font-semibold text-[#7F1D1D]">{track.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{track.items}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Student Growth Areas */}
      <section aria-labelledby="growth-heading" className="border-t border-[#E5DDD0] pt-12">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 id="growth-heading" className="font-serif text-2xl font-semibold text-[#1C1917]">
            Student Growth Areas
          </h3>
          <p className="text-xs uppercase tracking-[0.16em] text-[#57534E]">
            Balanced Practical & Textual Formation
          </p>
        </div>

        <div className="grid gap-px border border-[#E5DDD0] bg-[#E5DDD0] sm:grid-cols-2 lg:grid-cols-3">
          {GROWTH_AREAS.map((area, idx) => (
            <div key={area.title} className="bg-white p-6">
              <p className="mb-1.5 text-xs font-medium text-[#92400E] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h4 className="font-serif text-xl font-semibold text-[#1C1917]">{area.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{area.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nrutya Noopura Chintana Feature */}
      <section
        aria-labelledby="chintana-heading"
        className="grid items-stretch gap-8 border border-[#E5DDD0] bg-white p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <EditorialImage
            src={CHINTANA_INITIATIVE.imageSrc}
            alt={CHINTANA_INITIATIVE.imageAlt}
            aspectClass="aspect-[4/3]"
            caption={CHINTANA_INITIATIVE.imageCaption}
          />
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#92400E]">
            Research & Publications
          </p>
          <h3
            id="chintana-heading"
            className="mt-2 font-serif text-3xl font-semibold text-[#7F1D1D]"
          >
            {CHINTANA_INITIATIVE.title}
          </h3>
          <p className="mt-4 max-w-prose text-base leading-[1.75] text-[#57534E]">
            {CHINTANA_INITIATIVE.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={CHINTANA_INITIATIVE.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#7F1D1D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors duration-150 hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D]"
            >
              <span>Visit Research Blog</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            <a
              href={CHINTANA_INITIATIVE.featuredArticleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-2.5 text-xs font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#7F1D1D] hover:text-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D]"
            >
              <span>Essay: {CHINTANA_INITIATIVE.featuredArticleTitle}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 border-t border-[#E5DDD0] pt-4 text-xs uppercase tracking-[0.14em] text-[#57534E]">
            Research Blog · Textbooks · Karnataka State Exam Guides · Natyashastra Notes
          </p>
        </div>
      </section>
    </div>
  );
};
