import {useEffect, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import type {LifetimePromise} from '../types/chapters';
import {GoldFiligreeDivider, PressedBotanicalSprig} from './ScrapbookAccents';

interface PromisesGalleryProps {
  eyebrow: string;
  heading: string;
  subtitle: string;
  promises: LifetimePromise[];
}

const SEALED_VOWS_STORAGE_KEY = 'in-every-lifetime-2026-sealed-vows';

function loadSealedVows(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SEALED_VOWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function PromisesGallery({
  eyebrow,
  heading,
  subtitle,
  promises,
}: PromisesGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sealedIds, setSealedIds] = useState<string[]>(loadSealedVows);

  useEffect(() => {
    try {
      window.localStorage.setItem(SEALED_VOWS_STORAGE_KEY, JSON.stringify(sealedIds));
    } catch {
      // Ignore storage errors
    }
  }, [sealedIds]);

  const toggleSeal = (id: string) => {
    setSealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="chapter-three-promises"
      aria-label="Promises for every lifetime"
      className="paper-texture relative w-full overflow-hidden py-20 text-[#2B1B1E] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-96 w-96 rounded-full bg-[#D5ACAB]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6rem] bottom-24 h-96 w-96 rounded-full bg-[#D5B680]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.4}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            {heading}
          </h2>
          <GoldFiligreeDivider className="mt-5" />
          <p className="mt-5 text-sm leading-[1.85] text-[#573F43] sm:text-base">
            {subtitle}
          </p>
        </motion.div>

        {/* Quiet counter showing sealed vows */}
        <p className="mt-7 text-center text-xs tracking-[0.16em] text-[#7A6165] tabular-nums">
          {sealedIds.length} of {promises.length} vows sealed in wax
        </p>

        {/* Editorial 2-column grid with centered 5th centerpiece vow */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {promises.map((promise, idx) => {
            const isSealed = sealedIds.includes(promise.id);
            const isLastCentered = idx === promises.length - 1 && promises.length % 2 === 1;

            return (
              <motion.button
                key={promise.id}
                type="button"
                onClick={() => toggleSeal(promise.id)}
                aria-pressed={isSealed}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : {y: -3}}
                className={`group relative overflow-hidden rounded-[4px] border bg-[#FDFBF7] p-7 text-left transition-all duration-200 sm:p-9 ${
                  isSealed
                    ? 'border-[#6E1E2B]/45 shadow-[0_18px_36px_-18px_rgba(110,30,43,0.28)]'
                    : 'border-[#B89356]/30 shadow-[0_12px_26px_-18px_rgba(43,27,30,0.18)] hover:border-[#B89356]/60'
                } ${isLastCentered ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-2xl' : ''}`}
              >
                {/* Delicate inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 border border-[#B89356]/18"
                />

                {isLastCentered && (
                  <PressedBotanicalSprig className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-24 rotate-[155deg] text-[#9D686C]/20" />
                )}

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-[#8F6E38]">
                    <span className="font-display text-base italic text-[#6E1E2B]">
                      {promise.romanIndex}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{promise.vowTag}</span>
                  </div>

                  {/* Interactive Miniature Wax Heart Seal */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[11px] tracking-wide text-[#7A6165]">
                      {isSealed ? 'Sealed' : 'Tap to seal'}
                    </span>
                    <motion.span
                      animate={
                        isSealed
                          ? {scale: 1, opacity: 1}
                          : {scale: 0.85, opacity: 0.35}
                      }
                      transition={{type: 'spring', stiffness: 320, damping: 20}}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                        isSealed
                          ? 'wax-seal-surface border-[#A63447]/60'
                          : 'border-dashed border-[#B89356]/55 bg-[#F3EAE0]'
                      }`}
                    >
                      <svg
                        viewBox="0 0 32 32"
                        className={`h-4 w-4 ${
                          isSealed ? 'text-[#F3D7CE]' : 'text-[#8F6E38]/60'
                        }`}
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M16 27.2C15.5 27.2 15 27 14.6 26.6C12.1 24.3 5 18.2 5 12.2C5 8.5 7.9 5.8 11.4 5.8C13.4 5.8 15.1 6.8 16 8.3C16.9 6.8 18.6 5.8 20.6 5.8C24.1 5.8 27 8.5 27 12.2C27 18.2 19.9 24.3 17.4 26.6C17 27 16.5 27.2 16 27.2Z" />
                      </svg>
                    </motion.span>
                  </div>
                </div>

                <h3 className="relative z-10 mt-4 font-display text-2xl font-normal text-[#2B1B1E] sm:text-3xl leading-snug">
                  {promise.title}
                </h3>

                <div className="relative z-10 my-4 h-px w-12 bg-[#B89356]/45" />

                <p className="relative z-10 whitespace-pre-line text-[15px] leading-[1.85] text-[#573F43]">
                  {promise.promisePlaceholder}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
