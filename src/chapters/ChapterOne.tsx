import {motion} from 'framer-motion';
import type {ChapterOneContent, TimelineMilestone} from '../types/chapters';
import {CinematicTitleScreen} from '../components/CinematicTitleScreen';
import {ClosingMessage} from '../components/ClosingMessage';
import {StoryTimeline} from '../components/StoryTimeline';

interface ChapterOneProps {
  data: ChapterOneContent;
  onInspectMilestone: (milestone: TimelineMilestone) => void;
  onContinueToChapterTwo: () => void;
}

export function ChapterOne({
  data,
  onInspectMilestone,
  onContinueToChapterTwo,
}: ChapterOneProps) {
  const handleScrollToTimeline = () => {
    const timelineEl = document.getElementById('chapter-one-timeline');
    timelineEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <motion.main
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
      className="relative w-full"
    >
      {/* Scene 3: Cinematic Title Screen */}
      <CinematicTitleScreen
        siteTitle={data.siteTitle}
        siteSubtitle={data.siteSubtitle}
        chapterLabel={data.chapterLabel}
        chapterTitle={data.chapterTitle}
        chapterEpigraph={data.chapterEpigraph}
        backdropSrc={data.heroBackdropSrc}
        backdropAlt={data.heroBackdropAlt}
        onScrollToTimeline={handleScrollToTimeline}
      />

      {/* Scene 4 & 5: Interactive Storytelling Timeline with Vintage Polaroid Frames & Scrapbook Accents */}
      <StoryTimeline
        milestones={data.milestones}
        onInspectMilestone={onInspectMilestone}
      />

      {/* Scene 6 & 7: Heartfelt Closing Message & Animated Continue to Chapter II CTA */}
      <ClosingMessage
        closing={data.closing}
        nextChapterButtonLabel={data.nextChapterButtonLabel}
        onContinueToChapterTwo={onContinueToChapterTwo}
      />
    </motion.main>
  );
}
