import {motion} from 'framer-motion';
import {ArrowLeft, RotateCcw, VolumeX} from 'lucide-react';
import type {ChapterFourContent} from '../types/chapters';
import {getSafeYouTubeEmbedUrl} from '../utils/youtube';
import {GoldFiligreeDivider, PressedBotanicalSprig} from './ScrapbookAccents';

interface YouTubeFilmShowcaseProps {
  data: ChapterFourContent;
  isMusicPlayingUnmuted: boolean;
  onMuteBackgroundMusic: () => void;
  onReplayFromBeginning: () => void;
  onReturnToChapterThree: () => void;
}

export function YouTubeFilmShowcase({
  data,
  isMusicPlayingUnmuted,
  onMuteBackgroundMusic,
  onReplayFromBeginning,
  onReturnToChapterThree,
}: YouTubeFilmShowcaseProps) {
  const embedUrl = getSafeYouTubeEmbedUrl(data.youtubeUrl);

  return (
    <section
      id="chapter-four-screening"
      aria-label="Personal video message"
      className="paper-texture relative w-full overflow-hidden py-20 text-[#2B1B1E] sm:py-28"
    >
      {/* Subtle warm ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-96 w-96 rounded-full bg-[#D5B680]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6rem] bottom-24 h-96 w-96 rounded-full bg-[#D5ACAB]/22 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.35}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">
            {data.screeningEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            {data.screeningHeading}
          </h2>
          <GoldFiligreeDivider className="mt-5" />
        </motion.div>

        {/* Heirloom Cinema Frame */}
        <motion.div
          initial={{opacity: 0, y: 26}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
          className="relative mx-auto mt-12 max-w-4xl sm:mt-14"
        >
          <div
            aria-hidden="true"
            className="washi-tape-gold pointer-events-none absolute -top-3.5 left-1/2 z-20 h-7 w-32 -translate-x-1/2 -rotate-1"
          />
          <PressedBotanicalSprig className="pointer-events-none absolute -right-8 -bottom-10 hidden h-36 w-24 rotate-[18deg] text-[#9D686C]/28 lg:block" />

          <div className="polaroid-card relative rounded-[4px] p-3.5 pb-6 sm:p-5 sm:pb-8">
            {/* Velvet Bordered 16:9 Screen Container */}
            <div className="relative aspect-video w-full overflow-hidden rounded-[2px] border border-[#D5B680]/40 bg-[#1A0E12] shadow-[inset_0_2px_14px_rgba(0,0,0,0.6)]">
              {embedUrl && (
                <iframe
                  src={embedUrl}
                  title={data.filmTitle || 'A Message For You'}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>

            {/* Polaroid-style Lower Chin Caption & Piano Mute Control */}
            <div className="mt-5 flex flex-col gap-4 px-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-handwriting text-2xl leading-snug text-[#2B1B1E] sm:text-[1.75rem]">
                  {data.handwrittenCaption}
                </p>
                {(data.filmTitle.trim() || data.filmDatePlaceholder.trim()) && (
                  <p className="mt-0.5 text-xs tracking-[0.14em] text-[#7A6165]">
                    {data.filmTitle.trim() && <span>{data.filmTitle}</span>}
                    {data.filmTitle.trim() && data.filmDatePlaceholder.trim() && (
                      <span className="mx-2" aria-hidden="true">·</span>
                    )}
                    {data.filmDatePlaceholder.trim() && (
                      <span className="tabular-nums">{data.filmDatePlaceholder}</span>
                    )}
                  </p>
                )}
              </div>

              {embedUrl && isMusicPlayingUnmuted && (
                <button
                  type="button"
                  onClick={onMuteBackgroundMusic}
                  className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-full border border-[#B89356]/45 bg-[#F3EAE0] px-3.5 py-1.5 text-xs font-medium text-[#573F43] transition-colors hover:border-[#6E1E2B]/50 hover:text-[#6E1E2B] sm:self-auto whitespace-nowrap shrink-0"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mute piano for video</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quiet Keepsake Navigation Footer */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
          className="mt-16 flex flex-col items-center gap-5 text-center"
        >
          <GoldFiligreeDivider />

          <button
            type="button"
            onClick={onReplayFromBeginning}
            className="mt-2 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#6E1E2B] px-7 py-3 text-sm font-medium tracking-wide text-[#FAF5EE] shadow-[0_14px_30px_-14px_rgba(110,30,43,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8A2838] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4 text-[#E8D3AD]" aria-hidden="true" />
            <span>{data.replayButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onReturnToChapterThree}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs tracking-[0.14em] text-[#7A6165] transition-colors hover:text-[#6E1E2B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Chapter III — Every Lifetime After</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
