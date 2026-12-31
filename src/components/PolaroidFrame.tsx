import {useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {Camera, Expand} from 'lucide-react';
import type {TimelineMilestone} from '../types/chapters';

interface PolaroidFrameProps {
  milestone: TimelineMilestone;
  onInspect: (milestone: TimelineMilestone) => void;
}

export function PolaroidFrame({milestone, onInspect}: PolaroidFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const restRotate = prefersReducedMotion ? 0 : milestone.tiltDegrees;
  const tapeClass =
    milestone.tapeVariant === 'gold' ? 'washi-tape-gold' : 'washi-tape-dusty';

  return (
    <motion.div
      initial={{opacity: 0, y: 28, rotate: restRotate * 1.4}}
      whileInView={{opacity: 1, y: 0, rotate: restRotate}}
      viewport={{once: true, amount: 0.25}}
      transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {rotate: 0, y: -6, scale: 1.015, transition: {duration: 0.28}}
      }
      className="relative mx-auto w-full max-w-[350px] sm:max-w-[385px]"
    >
      {/* Translucent Scrapbook Washi Tape holding the Polaroid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-3.5 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-2 ${tapeClass}`}
      />

      {/* Clickable Vintage Polaroid Print */}
      <button
        type="button"
        onClick={() => onInspect(milestone)}
        aria-label={`Inspect ${milestone.milestoneLabel} photograph`}
        className="polaroid-card group relative block w-full rounded-[3px] p-3.5 pb-6 text-left transition-shadow duration-300 hover:shadow-[0_24px_48px_-14px_rgba(43,27,30,0.34)] sm:p-4 sm:pb-7"
      >
        {/* Photographic Emulsion Well (Square or 2:3 Portrait Collage) */}
        <div
          className={`relative w-full overflow-hidden shadow-[inset_0_1px_5px_rgba(43,27,30,0.22)] ${
            milestone.frameAspect === 'portrait'
              ? 'aspect-[2/3] bg-[#FAF8F4]'
              : 'aspect-square bg-[#2B1B1E]/10'
          }`}
        >
          {!imgError ? (
            <img
              src={milestone.imageSrc}
              alt={milestone.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                milestone.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              } ${
                milestone.imagePosition === 'top' ? 'object-top' : 'object-center'
              }`}
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#573F43]"
              style={{
                background:
                  'linear-gradient(145deg, #F3EAE0 0%, #EAD5D3 55%, #DFC496 100%)',
              }}
            >
              <Camera className="h-8 w-8 text-[#6E1E2B]/65" aria-hidden="true" />
              <p className="mt-3 font-display text-lg text-[#4A141E]">
                {milestone.milestoneLabel}
              </p>
              <p className="mt-1 text-xs text-[#7A6165]">
                Click to add your own photograph
              </p>
            </div>
          )}

          {/* Warm subtle analog gloss overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,250,240,0.12) 0%, transparent 45%, rgba(43,27,30,0.12) 100%)',
            }}
          />

          {/* Subtle Inspect Affordance on Hover/Focus */}
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#1A0E12]/65 text-[#FAF5EE] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Lower Polaroid Chin with Handwritten Caption & Date */}
        <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
          <p className="font-handwriting text-2xl leading-snug text-[#2B1B1E] sm:text-[1.65rem]">
            {milestone.handwrittenCaption}
          </p>
          <span className="shrink-0 font-handwriting text-base text-[#7A6165] tabular-nums">
            {milestone.datePlaceholder}
          </span>
        </div>
      </button>
    </motion.div>
  );
}
