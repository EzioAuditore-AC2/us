import {useCallback, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {ArrowRight} from 'lucide-react';
import type {LoveLetterContent} from '../types/chapters';
import {GoldFiligreeDivider, PressedBotanicalSprig} from './ScrapbookAccents';
import {TypewriterText} from './TypewriterText';

interface EnvelopeIntroProps {
  siteTitle: string;
  siteSubtitle: string;
  letter: LoveLetterContent;
  onLetterOpened: () => void;
  onContinueToChapter: () => void;
}

type EnvelopePhase = 'sealed' | 'opening' | 'letter';

const DUST_MOTES = [
  {top: '16%', left: '14%', size: 4, duration: '9s', delay: '0s'},
  {top: '28%', left: '82%', size: 3, duration: '11s', delay: '1.5s'},
  {top: '68%', left: '18%', size: 3, duration: '10s', delay: '2.2s'},
  {top: '74%', left: '84%', size: 5, duration: '12s', delay: '0.8s'},
  {top: '44%', left: '9%', size: 2.5, duration: '8.5s', delay: '3s'},
  {top: '20%', left: '66%', size: 3, duration: '10.5s', delay: '2.6s'},
];

export function EnvelopeIntro({
  siteTitle,
  siteSubtitle,
  letter,
  onLetterOpened,
  onContinueToChapter,
}: EnvelopeIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [showBodyParagraphs, setShowBodyParagraphs] = useState(false);

  const handleOpenEnvelope = () => {
    if (phase !== 'sealed') return;
    onLetterOpened();
    setPhase('opening');

    const revealDelay = prefersReducedMotion ? 120 : 1250;
    window.setTimeout(() => {
      setPhase('letter');
    }, revealDelay);
  };

  const handleTypewriterComplete = useCallback(() => {
    setShowBodyParagraphs(true);
  }, []);

  return (
    <section
      aria-label="Sealed love letter introduction"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#1A0E12] px-5 py-16 text-[#F8F1E7] sm:px-8"
    >
      {/* Warm romantic candlelight ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(110, 30, 43, 0.36) 0%, rgba(43, 19, 26, 0.65) 45%, rgba(20, 10, 13, 0.96) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12%] left-1/2 h-[420px] w-[540px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(213, 182, 128, 0.38) 0%, rgba(213, 172, 171, 0.14) 52%, transparent 76%)',
        }}
      />

      {/* Subtle floating champagne-gold dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {DUST_MOTES.map((mote, index) => (
          <span
            key={index}
            className="ambient-mote absolute rounded-full bg-[#E8D3AD]"
            style={{
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              boxShadow: '0 0 12px rgba(232, 211, 173, 0.55)',
              ['--mote-duration' as string]: mote.duration,
              ['--mote-delay' as string]: mote.delay,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase !== 'letter' ? (
          <motion.div
            key="envelope-stage"
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -18, scale: 0.97}}
            transition={{duration: 0.75, ease: [0.22, 1, 0.36, 1]}}
            className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
          >
            {/* Subtle title above the sealed envelope */}
            <div className="mb-9 sm:mb-11">
              <p className="text-xs tracking-[0.22em] text-[#D5B680]/90 sm:text-sm">
                {siteSubtitle}
              </p>
              <h1 className="mt-2.5 font-display text-4xl font-normal tracking-wide text-[#FAF5EE] sm:text-5xl md:text-[3.5rem] leading-[1.08]">
                {siteTitle}
              </h1>
              <GoldFiligreeDivider className="mt-4 opacity-80" />
            </div>

            {/* Interactive Sealed Cotton-Paper Envelope */}
            <div
              className="relative w-full max-w-[430px]"
              style={{perspective: '1200px'}}
            >
              {/* Soft shadow pool beneath envelope */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-7 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-full bg-black/55 blur-2xl"
              />

              <motion.div
                whileHover={phase === 'sealed' ? {y: -4} : undefined}
                transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
                onClick={handleOpenEnvelope}
                role="button"
                tabIndex={phase === 'sealed' ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenEnvelope();
                  }
                }}
                aria-label="Open sealed love letter"
                className="group relative aspect-[1.46/1] w-full cursor-pointer select-none rounded-[4px] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.68)]"
              >
                {/* Envelope Back Interior */}
                <div className="absolute inset-0 overflow-hidden rounded-[4px] bg-[#E3D3BE]">
                  {/* Subtle inner floral lining pattern */}
                  <div
                    className="absolute inset-2 border border-[#B89356]/30"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 30%, rgba(110,30,43,0.12), rgba(243,234,224,0.65) 70%)',
                    }}
                  />
                </div>

                {/* Inner Folded Love Letter Card Rising on Open */}
                <motion.div
                  initial={{y: 0, opacity: 0.95}}
                  animate={
                    phase === 'opening'
                      ? {y: -86, opacity: 1}
                      : {y: 0, opacity: 0.92}
                  }
                  transition={{
                    duration: 0.85,
                    delay: phase === 'opening' ? 0.38 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-x-4 top-3 bottom-4 z-10 rounded-[2px] border border-[#D5B680]/45 bg-[#FDFBF7] px-6 py-5 text-left shadow-md"
                >
                  <p className="font-handwriting text-xl text-[#6E1E2B]">
                    {letter.salutation}
                  </p>
                  <div className="mt-3 space-y-2 opacity-45">
                    <div className="h-px w-full bg-[#B89356]/55" />
                    <div className="h-px w-11/12 bg-[#B89356]/45" />
                    <div className="h-px w-4/5 bg-[#B89356]/35" />
                  </div>
                </motion.div>

                {/* Envelope Front Pocket Folds (Left, Right, Bottom) */}
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px]">
                  {/* Left fold */}
                  <div
                    className="envelope-paper absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                      filter: 'brightness(0.97)',
                    }}
                  />
                  {/* Right fold */}
                  <div
                    className="envelope-paper absolute inset-0"
                    style={{
                      clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                      filter: 'brightness(0.95)',
                    }}
                  />
                  {/* Bottom triangular pocket */}
                  <div
                    className="envelope-paper absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                      boxShadow: 'inset 0 2px 12px rgba(43, 27, 30, 0.08)',
                    }}
                  />
                  {/* Delicate gold-foil seam hairlines */}
                  <svg
                    viewBox="0 0 430 294"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 294 L215 132 L430 294"
                      fill="none"
                      stroke="rgba(184, 147, 86, 0.34)"
                      strokeWidth="1"
                    />
                    <rect
                      x="9"
                      y="9"
                      width="412"
                      height="276"
                      rx="2"
                      fill="none"
                      stroke="rgba(184, 147, 86, 0.25)"
                      strokeWidth="0.9"
                    />
                  </svg>

                  {/* Handwritten Addressee & Postmark on Lower Pocket */}
                  <div className="absolute right-6 bottom-4 left-6 flex items-end justify-between text-[#4A141E]">
                    <div className="text-left">
                      <p className="font-handwriting text-xl leading-none text-[#4A141E] sm:text-2xl">
                        {letter.envelopeTo}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.14em] text-[#7A6165]">
                        {letter.envelopeFrom}
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.16em] text-[#8F6E38]">
                      {letter.envelopePostmark}
                    </span>
                  </div>
                </div>

                {/* Top Triangular Flap with 3D Opening Rotation */}
                <motion.div
                  initial={{rotateX: 0}}
                  animate={phase === 'opening' ? {rotateX: -175} : {rotateX: 0}}
                  transition={{duration: 0.78, ease: [0.22, 1, 0.36, 1]}}
                  style={{
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%]"
                >
                  <div
                    className="envelope-paper h-full w-full shadow-[0_10px_22px_-12px_rgba(43,27,30,0.45)]"
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  />
                  <svg
                    viewBox="0 0 430 170"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M1 1 L215 168 L429 1"
                      fill="none"
                      stroke="rgba(184, 147, 86, 0.42)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </motion.div>

                {/* Embossed Burgundy Wax Heart Seal */}
                <motion.div
                  animate={
                    phase === 'opening'
                      ? {scale: 1.15, opacity: 0, y: -12}
                      : {scale: 1, opacity: 1, y: 0}
                  }
                  transition={{duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
                  className="pointer-events-none absolute top-[53%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="wax-seal-surface relative flex h-16 w-16 items-center justify-center rounded-full border border-[#A63447]/60 transition-transform duration-300 group-hover:scale-105 sm:h-[72px] sm:w-[72px]">
                    {/* Organic wax outer ridge */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-1.5 rounded-full border border-[#F4E6E5]/18"
                    />
                    {/* Embossed Heart Relief */}
                    <svg
                      viewBox="0 0 32 32"
                      className="h-7 w-7 text-[#F3D7CE]/90 drop-shadow-[0_1px_2px_rgba(32,6,11,0.75)] sm:h-8 sm:w-8"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M16 27.2C15.5 27.2 15 27 14.6 26.6C12.1 24.3 5 18.2 5 12.2C5 8.5 7.9 5.8 11.4 5.8C13.4 5.8 15.1 6.8 16 8.3C16.9 6.8 18.6 5.8 20.6 5.8C24.1 5.8 27 8.5 27 12.2C27 18.2 19.9 24.3 17.4 26.6C17 27 16.5 27.2 16 27.2Z" />
                    </svg>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Primary CTA Button: "Open My Letter" */}
            <div className="mt-10 flex flex-col items-center gap-3 sm:mt-12">
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                disabled={phase !== 'sealed'}
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                className="btn-gold-shimmer relative inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D5B680]/60 bg-[#6E1E2B] px-8 py-3.5 font-display text-lg tracking-[0.08em] text-[#FAF5EE] shadow-[0_14px_34px_-10px_rgba(110,30,43,0.75)] transition-colors duration-200 hover:bg-[#8A2838] disabled:opacity-70 whitespace-nowrap shrink-0"
              >
                <span>Open My Letter</span>
                <ArrowRight className="h-4 w-4 text-[#E8D3AD]" aria-hidden="true" />
              </motion.button>
              <p className="text-xs tracking-wide text-[#D5B680]/70">
                Sound softly begins as the wax seal opens
              </p>
            </div>
          </motion.div>
        ) : (
          /* Scene 2: Unfolded Short Love Letter */
          <motion.article
            key="letter-stage"
            initial={{opacity: 0, y: 36, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -24}}
            transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
            className="relative z-10 mx-auto w-full max-w-2xl"
          >
            <div className="paper-texture relative overflow-hidden rounded-[4px] border border-[#D5B680]/45 px-6 py-10 text-[#2B1B1E] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.72)] sm:px-12 sm:py-14">
              {/* Antique inner double hairline border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#B89356]/28 sm:inset-4"
              />

              {/* Subtle pressed floral botanical sprig accent */}
              <PressedBotanicalSprig className="pointer-events-none absolute -top-3 -right-3 h-32 w-24 rotate-12 text-[#9D686C]/28 sm:h-40 sm:w-28" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 text-xs tracking-[0.18em] text-[#8F6E38]">
                  <span>{siteTitle}</span>
                  <span>{letter.envelopePostmark}</span>
                </div>

                <h2 className="mt-7 font-handwriting text-3xl font-medium text-[#6E1E2B] sm:text-4xl">
                  {letter.salutation}
                </h2>

                <div className="mt-6 min-h-[3.5rem] font-display text-xl leading-relaxed text-[#2B1B1E] italic sm:text-2xl">
                  <TypewriterText
                    text={letter.openingTypewriterLine}
                    speedMs={28}
                    startDelayMs={200}
                    onComplete={handleTypewriterComplete}
                  />
                </div>

                <motion.div
                  initial={{opacity: 0, y: 10}}
                  animate={showBodyParagraphs ? {opacity: 1, y: 0} : {opacity: 0, y: 10}}
                  transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
                  className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[#573F43] sm:text-base"
                >
                  {letter.paragraphs.map((paragraph, index) => (
                    <p key={index} className="whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}

                  <div className="pt-5">
                    <p className="text-sm italic text-[#7A6165]">
                      {letter.closingSignatureLabel}
                    </p>
                    <p className="mt-1 font-handwriting text-3xl text-[#6E1E2B]">
                      {letter.signatureName}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{opacity: 0, y: 12}}
                  animate={showBodyParagraphs ? {opacity: 1, y: 0} : {opacity: 0, y: 12}}
                  transition={{duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
                  className="mt-10 flex flex-col items-center border-t border-[#B89356]/25 pt-8 sm:flex-row sm:justify-between"
                >
                  <p className="mb-4 text-xs tracking-wide text-[#7A6165] sm:mb-0">
                    Chapter I · The Beginning of Us
                  </p>
                  <motion.button
                    type="button"
                    onClick={onContinueToChapter}
                    whileHover={{scale: 1.02}}
                    whileTap={{scale: 0.98}}
                    className="btn-gold-shimmer relative inline-flex min-h-[46px] items-center gap-2.5 overflow-hidden rounded-full border border-[#B89356]/50 bg-[#6E1E2B] px-7 py-3 font-display text-base tracking-[0.06em] text-[#FAF5EE] shadow-md transition-colors duration-200 hover:bg-[#8A2838] whitespace-nowrap shrink-0"
                  >
                    <span>Begin Chapter I</span>
                    <ArrowRight className="h-4 w-4 text-[#E8D3AD]" aria-hidden="true" />
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
