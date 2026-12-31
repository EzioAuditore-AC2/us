import {motion} from 'framer-motion';
import type {ChapterThreeContent} from '../types/chapters';
import {CinematicTitleScreen} from '../components/CinematicTitleScreen';
import {ClosingMessage} from '../components/ClosingMessage';
import {PromisesGallery} from '../components/PromisesGallery';

interface ChapterThreeProps {
  data: ChapterThreeContent;
  onReplayFromBeginning: () => void;
  onReturnToChapterTwo: () => void;
}

export function ChapterThree({
  data,
  onReplayFromBeginning,
  onReturnToChapterTwo,
}: ChapterThreeProps) {
  const handleScrollToPromises = () => {
    const el = document.getElementById('chapter-three-promises');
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
      {/* Scene 1: Chapter III Cinematic Title Screen */}
      <CinematicTitleScreen
        siteTitle={data.siteTitle}
        siteSubtitle={data.siteSubtitle}
        chapterLabel={data.chapterLabel}
        chapterTitle={data.chapterTitle}
        chapterEpigraph={data.chapterEpigraph}
        backdropSrc={data.heroBackdropSrc}
        backdropAlt={data.heroBackdropAlt}
        onScrollToTimeline={handleScrollToPromises}
      />

      {/* Scene 2: Five Interactive Wax-Sealed Promises */}
      <PromisesGallery
        eyebrow={data.promisesEyebrow}
        heading={data.promisesHeading}
        subtitle={data.promisesSubtitle}
        promises={data.promises}
      />

      {/* Scene 3: Final Keepsake Letter & Next Chapter */}
      <ClosingMessage
        closing={data.closing}
        nextChapterButtonLabel={data.replayButtonLabel}
        onContinueToChapterTwo={onReplayFromBeginning}
        stampLabel="CHAPTER III"
        previousChapterLabel="Return to Chapter II — A Year With You"
        onGoToPreviousChapter={onReturnToChapterTwo}
      />
    </motion.main>
  );
}
