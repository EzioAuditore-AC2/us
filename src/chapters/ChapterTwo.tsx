import {motion} from 'framer-motion';
import type {ChapterTwoContent, TimelineMilestone} from '../types/chapters';
import {CinematicTitleScreen} from '../components/CinematicTitleScreen';
import {ClosingMessage} from '../components/ClosingMessage';
import {LittleThingsNotes} from '../components/LittleThingsNotes';
import {SeasonalChronicle} from '../components/SeasonalChronicle';

interface ChapterTwoProps {
  data: ChapterTwoContent;
  onInspectMemory: (memory: TimelineMilestone) => void;
  onContinueToNext: () => void;
  onReturnToChapterOne: () => void;
}

export function ChapterTwo({
  data,
  onInspectMemory,
  onContinueToNext,
  onReturnToChapterOne,
}: ChapterTwoProps) {
  const handleScrollToSeasons = () => {
    const el = document.getElementById('chapter-two-seasons');
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <motion.main
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
      className="relative w-full"
    >
      {/* Scene 1: Chapter II Cinematic Title Screen */}
      <CinematicTitleScreen
        siteTitle={data.siteTitle}
        siteSubtitle={data.siteSubtitle}
        chapterLabel={data.chapterLabel}
        chapterTitle={data.chapterTitle}
        chapterEpigraph={data.chapterEpigraph}
        backdropSrc={data.heroBackdropSrc}
        backdropAlt={data.heroBackdropAlt}
        onScrollToTimeline={handleScrollToSeasons}
      />

      {/* Scene 2: Four Seasons & Favorite Ordinary Day Polaroid Chronicle */}
      <SeasonalChronicle
        eyebrow={data.seasonsIntroEyebrow}
        heading={data.seasonsIntroHeading}
        body={data.seasonsIntroBody}
        memories={data.seasonalMemories}
        onInspectMemory={onInspectMemory}
      />

      {/* Scene 3: Handwritten Scrapbook Keepsake Notes */}
      <LittleThingsNotes
        eyebrow={data.littleThingsEyebrow}
        heading={data.littleThingsHeading}
        subtitle={data.littleThingsSubtitle}
        notes={data.littleThingsNotes}
      />

      {/* Scene 4: Heartfelt Closing Letter & Next Chapter Transition */}
      <ClosingMessage
        closing={data.closing}
        nextChapterButtonLabel={data.nextChapterButtonLabel}
        onContinueToChapterTwo={onContinueToNext}
        stampLabel="CHAPTER II"
        previousChapterLabel="Return to Chapter I — The Beginning of Us"
        onGoToPreviousChapter={onReturnToChapterOne}
      />
    </motion.main>
  );
}
