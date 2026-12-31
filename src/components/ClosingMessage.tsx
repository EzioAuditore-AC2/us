import {motion, useReducedMotion} from 'framer-motion';
import {ArrowRight} from 'lucide-react';
import type {ClosingLetterContent} from '../types/chapters';
import {
  GoldFiligreeDivider,
  PressedBotanicalSprig,
  VintagePostmarkStamp,
} from './ScrapbookAccents';

interface ClosingMessageProps {
  closing: ClosingLetterContent;
  nextChapterButtonLabel: string;
  onContinueToChapterTwo: () => void;
  stampLabel?: string;
  previousChapterLabel?: string;
  onGoToPreviousChapter?: () => void;
}

export function ClosingMessage({
  closing,
  nextChapterButtonLabel,
  onContinueToChapterTwo,
  stampLabel = 'CHAPTER I',
  previousChapterLabel,
  onGoToPreviousChapter,
}: ClosingMessageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Heartfelt closing message"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#F3EAE0] to-[#231016] px-5 pt-16 pb-28 sm:px-8 sm:pt-24 sm:pb-36"
    >
      {/* Heirloom Stationery Closing Letter Card */}
      <motion.div
        initial={{opacity: 0, y: 28}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.25}}
        transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
        className="paper-texture relative mx-auto max-w-3xl overflow-hidden rounded-[4px] border border-[#D5B680]/50 px-6 py-12 text-center text-[#2B1B1E] shadow-[0_30px_64px_-22px_rgba(26,14,18,0.42)] sm:px-14 sm:py-16"
      >
        {/* Inner Antique Double Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B89356]/30 sm:inset-5"
        />

        {/* Pressed Botanical Sprigs framing the closing note */}
        <PressedBotanicalSprig className="pointer-events-none absolute -top-4 -left-4 h-36 w-24 -rotate-12 text-[#9D686C]/25 sm:h-44 sm:w-28" />
        <PressedBotanicalSprig className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-24 rotate-[162deg] text-[#8F6E38]/25 sm:h-44 sm:w-28" />

        <div className="relative z-10 mx-auto max-w-xl">
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">
            {closing.eyebrow}
          </p>

          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            {closing.heading}
          </h2>

          <GoldFiligreeDivider className="mt-5" />

          <div className="mt-8 space-y-5 text-[15px] leading-[1.95] text-[#573F43] sm:text-base">
            {closing.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <p className="text-sm italic text-[#7A6165]">
              {closing.closingSignoff}
            </p>
            <p className="mt-1.5 font-handwriting text-4xl text-[#6E1E2B]">
              {closing.signatureName}
            </p>
            <p className="mt-4 text-xs tracking-[0.18em] text-[#8F6E38]">
              {closing.dateStamp}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-center sm:absolute sm:right-9 sm:bottom-8 sm:mt-0">
          <VintagePostmarkStamp label={stampLabel} className="opacity-70" />
        </div>
      </motion.div>

      {/* Scene 7: Animated Next Chapter Button */}
      <motion.div
        initial={{opacity: 0, y: 24}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.4}}
        transition={{duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1]}}
        className="relative z-10 mx-auto mt-16 flex max-w-2xl flex-col items-center text-center sm:mt-20"
      >
        <p className="text-xs tracking-[0.22em] text-[#E8D3AD]/85">
          The Story Continues
        </p>

        <motion.button
          type="button"
          onClick={onContinueToChapterTwo}
          whileHover={prefersReducedMotion ? undefined : {scale: 1.025, y: -2}}
          whileTap={prefersReducedMotion ? undefined : {scale: 0.985}}
          className="btn-gold-shimmer group relative mt-5 inline-flex min-h-[54px] max-w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D5B680]/65 bg-[#6E1E2B] px-7 py-4 font-display text-lg tracking-[0.04em] text-[#FAF5EE] shadow-[0_18px_44px_-12px_rgba(0,0,0,0.62)] transition-colors duration-200 hover:bg-[#8A2838] sm:px-10 sm:text-xl"
        >
          <span className="truncate">{nextChapterButtonLabel}</span>
          <motion.span
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : {x: [0, 4, 0]}}
            transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
            className="shrink-0"
          >
            <ArrowRight className="h-5 w-5 text-[#E8D3AD]" />
          </motion.span>
        </motion.button>

        {previousChapterLabel && onGoToPreviousChapter && (
          <button
            type="button"
            onClick={onGoToPreviousChapter}
            className="mt-5 inline-flex min-h-[40px] items-center text-xs tracking-[0.14em] text-[#E8D3AD]/80 underline-offset-4 transition-colors hover:text-[#FAF5EE] hover:underline"
          >
            {previousChapterLabel}
          </button>
        )}

        <p className="mt-6 text-xs tracking-[0.14em] text-[#F4E6E5]/60">
          In Every Lifetime · 2026: A Year of Loving You
        </p>
      </motion.div>
    </section>
  );
}
