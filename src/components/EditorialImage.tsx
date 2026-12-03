import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  fitMode?: 'cover' | 'contain';
  onClick?: () => void;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  caption,
  className = '',
  imgClassName = '',
  fitMode = 'cover',
  onClick,
}) => {
  const [hasError, setHasError] = useState(false);

  const Wrapper = onClick ? 'button' : 'div';
  const fitClass = fitMode === 'contain' ? 'object-contain bg-white p-2' : 'object-cover';

  return (
    <figure className={`m-0 ${className}`}>
      <Wrapper
        {...(onClick
          ? {
              type: 'button' as const,
              onClick,
              className: `group relative block w-full overflow-hidden border border-[#E5DDD0] bg-[#F2ECE2] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7F1D1D] ${aspectClass}`,
            }
          : {
              className: `relative block w-full overflow-hidden border border-[#E5DDD0] bg-[#F2ECE2] ${aspectClass}`,
            })}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`h-full w-full ${fitClass} transition-transform duration-300 ease-out ${
              onClick ? 'group-hover:scale-[1.02]' : ''
            } ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE2] to-[#E5DDD0] p-6 text-center">
            <svg
              viewBox="0 0 48 48"
              className="mb-3 h-10 w-10 text-[#7F1D1D]/70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="18" />
              <circle cx="24" cy="24" r="6" />
              <path d="M24 6v8M24 34v8M6 24h8M34 24h8" />
            </svg>
            <p className="font-serif text-base font-semibold text-[#1C1917]">{alt}</p>
            <p className="mt-1 text-xs text-[#57534E]">Archival Exhibition Plate</p>
          </div>
        )}
      </Wrapper>
      {caption && (
        <figcaption className="mt-2.5 font-serif text-xs italic leading-relaxed text-[#57534E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
