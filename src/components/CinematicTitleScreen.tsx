import {useRef, useState} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ChevronDown} from 'lucide-react';
import {GoldFiligreeDivider} from './ScrapbookAccents';

interface CinematicTitleScreenProps {
  siteTitle: string;
  siteSubtitle: string;
  chapterLabel: string;
  chapterTitle: string;
  chapterEpigraph: string;
  backdropSrc: string;
  backdropAlt: string;
  onScrollToTimeline: () => void;
  scrollLabel?: string;
}

export function CinematicTitleScreen({
  siteTitle,
  siteSubtitle,
  chapterLabel,
  chapterTitle,
  chapterEpigraph,
  backdropSrc,
  backdropAlt,
  onScrollToTimeline,
  scrollLabel = 'Scroll to explore our story',
}: CinematicTitleScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, prefersReducedMotion ? 1.03 : 1.12]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '22%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapter I title screen"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#1E1015] px-6 py-24 text-center text-[#FAF5EE]"
    >
      {/* Parallax 35mm Backdrop Photograph */}
      <motion.div
        style={{y: bgY, scale: bgScale}}
        className="pointer-events-none absolute inset-0"
      >
        {!imageFailed ? (
          <img
            src={backdropSrc}
            alt={backdropAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, #6E1E2B 0%, #2B131A 55%, #1A0E12 100%)',
            }}
          />
        )}

        {/* Measured romantic contrast scrim for high WCAG legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(26, 14, 18, 0.68) 0%, rgba(34, 16, 22, 0.56) 44%, rgba(26, 14, 18, 0.78) 84%, rgba(250, 245, 238, 1) 100%)',
          }}
        />
        {/* Soft champagne gold sun-flare accent */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at 25% 24%, rgba(232, 211, 173, 0.32), transparent 55%)',
          }}
        />
      </motion.div>

      {/* Center Cinematic Title Typography */}
      <motion.div
        style={{opacity: textOpacity, y: textY}}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        <motion.p
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
          className="flex flex-wrap items-center justify-center gap-2.5 text-xs tracking-[0.22em] text-[#E8D3AD] sm:text-sm"
        >
          <span>{siteTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{siteSubtitle}</span>
        </motion.p>

        <motion.div
          initial={{opacity: 0, scaleX: 0.7}}
          animate={{opacity: 1, scaleX: 1}}
          transition={{duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
          className="mt-6"
        >
          <GoldFiligreeDivider />
        </motion.div>

        <motion.h1
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1.05, delay: 0.35, ease: [0.22, 1, 0.36, 1]}}
          className="mt-7 font-display text-4xl font-normal tracking-wide text-[#FAF5EE] sm:text-6xl md:text-[4.35rem] leading-[1.08]"
        >
          <span className="block text-2xl font-normal italic tracking-[0.12em] text-[#E8D3AD] sm:text-3xl md:text-4xl">
            {chapterLabel}
          </span>
          <span className="mt-2 block">{chapterTitle}</span>
        </motion.h1>

        {chapterEpigraph.trim().length > 0 && (
          <motion.p
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.95, delay: 0.65, ease: [0.22, 1, 0.36, 1]}}
            className="mt-7 max-w-xl whitespace-pre-line text-sm leading-[1.85] text-[#F4E6E5]/90 italic sm:text-base"
          >
            {chapterEpigraph}
          </motion.p>
        )}

        {/* Scroll Cue Button */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1]}}
          className="mt-14 sm:mt-16"
        >
          <button
            type="button"
            onClick={onScrollToTimeline}
            className="group inline-flex min-h-[44px] flex-col items-center gap-2 text-xs tracking-[0.2em] text-[#E8D3AD]/90 transition-colors hover:text-[#FAF5EE]"
          >
            <span>{scrollLabel}</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : {y: [0, 6, 0]}}
              transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D3AD]/35 bg-[#1A0E12]/35 backdrop-blur-sm transition-colors group-hover:border-[#E8D3AD]/70"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
