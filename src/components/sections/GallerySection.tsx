import React, { useEffect, useMemo, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { GALLERY_PLATES, GalleryCategory, GalleryPlate } from '../../data/brochureData';
import { OperationType, db, handleFirestoreError } from '../../lib/firebase';
import { EditorialImage } from '../EditorialImage';
import { SectionHeader } from '../SectionHeader';

const CATEGORY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Plates' },
  { id: 'brochure', label: 'Official Brochure & Crest' },
  { id: 'performances', label: 'Student Performances' },
  { id: 'costume', label: 'Costume & Makeup' },
  { id: 'research', label: 'Research & Textbooks' },
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedPlate, setSelectedPlate] = useState<GalleryPlate | null>(null);
  const [uploadedPlates, setUploadedPlates] = useState<GalleryPlate[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'galleryPhotos'), where('published', '==', true));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const sortedDocs = [...snap.docs].sort((a, b) => {
          const ta = a.data().createdAt?.toMillis?.() ?? 0;
          const tb = b.data().createdAt?.toMillis?.() ?? 0;
          return tb - ta;
        });
        const dynamic: GalleryPlate[] = sortedDocs.map((d, idx) => {
          const data = d.data();
          return {
            id: d.id,
            plateNumber: `Studio ${String(idx + 1).padStart(2, '0')}`,
            category: data.category as Exclude<GalleryCategory, 'all'>,
            categoryLabel: String(data.categoryLabel),
            title: String(data.title),
            description: String(data.description),
            imageSrc: String(data.imageDataUrl),
            imageAlt: String(data.title),
            caption: `${String(data.title)} — ${String(data.description)}`,
            attribution: String(data.attribution),
            fitMode: 'cover',
          };
        });
        setUploadedPlates(dynamic);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'galleryPhotos');
      }
    );
    return () => unsub();
  }, []);

  const allPlates = useMemo(
    () => [...uploadedPlates, ...GALLERY_PLATES],
    [uploadedPlates]
  );

  const filteredPlates =
    activeCategory === 'all'
      ? allPlates
      : allPlates.filter((plate) => plate.category === activeCategory);

  useEffect(() => {
    if (!selectedPlate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPlate(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlate]);

  return (
    <div className="space-y-12">
      <SectionHeader
        kicker="Archival Plates"
        title="Visual Journey"
        subtitle="Official brochure, trademarked emblem, performance & scholarship"
      />

      {/* Interactive Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5 border border-[#E5DDD0] bg-[#F2ECE2] p-1.5"
          role="tablist"
          aria-label="Filter visual journey plates"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D] ${
                  isSelected
                    ? 'bg-white text-[#7F1D1D] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#57534E] tabular-nums">
          Showing {filteredPlates.length} of {allPlates.length} curated plates
        </p>
      </div>

      {/* Curated Exhibition Plates Grid */}
      <div className="grid gap-8 md:grid-cols-3">
        {filteredPlates.map((plate) => (
          <article
            key={plate.id}
            className="flex flex-col justify-between border border-[#E5DDD0] bg-white p-5"
          >
            <div>
              <div className="mb-3 flex items-baseline justify-between text-xs text-[#57534E]">
                <span className="font-medium uppercase tracking-[0.14em] text-[#92400E] tabular-nums">
                  {plate.plateNumber}
                </span>
                <span>{plate.categoryLabel}</span>
              </div>

              <div className="relative">
                <EditorialImage
                  src={plate.imageSrc}
                  alt={plate.imageAlt}
                  aspectClass="aspect-[4/3]"
                  fitMode={plate.fitMode ?? 'cover'}
                  onClick={() => setSelectedPlate(plate)}
                />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1C1917]">
                {plate.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{plate.description}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E5DDD0] pt-4">
              <span className="text-xs italic text-[#57534E]">{plate.attribution}</span>
              <button
                type="button"
                onClick={() => setSelectedPlate(plate)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#7F1D1D] transition-colors duration-150 hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D] whitespace-nowrap"
              >
                <Expand size={13} aria-hidden="true" />
                <span>Inspect Plate</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal for Plate Inspection */}
      {selectedPlate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140E0C]/80 p-4 backdrop-blur-xs sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedPlate(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[#E5DDD0] bg-[#FAF7F2] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#92400E] tabular-nums">
                  {selectedPlate.plateNumber} · {selectedPlate.categoryLabel}
                </p>
                <h3 id="lightbox-title" className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                  {selectedPlate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlate(null)}
                aria-label="Close plate viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5DDD0] bg-white text-[#1C1917] transition-colors duration-150 hover:border-[#7F1D1D] hover:text-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D]"
              >
                <X size={18} />
              </button>
            </div>

            <EditorialImage
              src={selectedPlate.imageSrc}
              alt={selectedPlate.imageAlt}
              aspectClass={selectedPlate.fitMode === 'contain' ? 'aspect-[16/11]' : 'aspect-[4/3]'}
              fitMode={selectedPlate.fitMode ?? 'cover'}
              caption={selectedPlate.caption}
            />

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E5DDD0] pt-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-[#57534E]">
                {selectedPlate.description}
              </p>
              <span className="shrink-0 text-xs font-medium text-[#1C1917]">
                {selectedPlate.attribution}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
