import {motion} from 'framer-motion';
import type {ChapterFourContent} from '../types/chapters';
import {CinematicTitleScreen} from '../components/CinematicTitleScreen';
import {YouTubeFilmShowcase} from '../components/YouTubeFilmShowcase';

interface ChapterFourProps {
  data: ChapterFourContent;
  isMusicPlayingUnmuted: boolean;
  onMuteBackgroundMusic: () => void;
  onReplayFromBeginning: () => void;
  onReturnToChapterThree: () => void;
}

export function ChapterFour({
  data,
  isMusicPlayingUnmuted,
  onMuteBackgroundMusic,
  onReplayFromBeginning,
  onReturnToChapterThree,
}: ChapterFourProps) {
  const handleScrollToScreening = () => {
    const el = document.getElementById('chapter-four-screening');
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
      {/* Scene 1: Chapter IV Title Screen */}
      <CinematicTitleScreen
        siteTitle={data.siteTitle}
        siteSubtitle={data.siteSubtitle}
        chapterLabel={data.chapterLabel}
        chapterTitle={data.chapterTitle}
        chapterEpigraph={data.chapterEpigraph}
        backdropSrc={data.heroBackdropSrc}
        backdropAlt={data.heroBackdropAlt}
        onScrollToTimeline={handleScrollToScreening}
        scrollLabel="Watch my message"
      />

      {/* Scene 2: Dedicated Video Message Screening */}
      <YouTubeFilmShowcase
        data={data}
        isMusicPlayingUnmuted={isMusicPlayingUnmuted}
        onMuteBackgroundMusic={onMuteBackgroundMusic}
        onReplayFromBeginning={onReplayFromBeginning}
        onReturnToChapterThree={onReturnToChapterThree}
      />
    </motion.main>
  );
}
