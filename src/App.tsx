import {useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig} from 'framer-motion';
import {romanticAudio} from './audio/ambientMusic';
import {ChapterFour} from './chapters/ChapterFour';
import {ChapterOne} from './chapters/ChapterOne';
import {ChapterThree} from './chapters/ChapterThree';
import {ChapterTwo} from './chapters/ChapterTwo';
import {AmbientControls} from './components/AmbientControls';
import {ChapterTwoPreviewModal} from './components/ChapterTwoPreviewModal';
import {EnvelopeIntro} from './components/EnvelopeIntro';
import {FilmGrainOverlay} from './components/FilmGrainOverlay';
import {PolaroidLightbox} from './components/PolaroidLightbox';
import {DEFAULT_CHAPTER_FOUR_DATA} from './data/chapterFourData';
import {DEFAULT_CHAPTER_THREE_DATA} from './data/chapterThreeData';
import {DEFAULT_CHAPTER_TWO_DATA} from './data/chapterTwoData';
import {DEFAULT_CHAPTER_ONE_DATA} from './data/storyData';
import type {ChapterId, TimelineMilestone} from './types/chapters';

export default function App() {
  const [stage, setStage] = useState<'envelope' | 'chapter'>('envelope');
  const [activeChapter, setActiveChapter] = useState<ChapterId>('chapter-1');

  // Ambient music state
  const [musicStarted, setMusicStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Interactive modals
  const [inspectedPhoto, setInspectedPhoto] = useState<{
    chapter: ChapterId;
    milestoneId: string;
  } | null>(null);
  const [isChaptersModalOpen, setIsChaptersModalOpen] = useState(false);

  // Track scroll position to adapt floating controls contrast on dark vs cream sections
  const [scrolledIntoCream, setScrolledIntoCream] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (stage !== 'chapter') {
        setScrolledIntoCream(false);
        return;
      }
      const threshold = window.innerHeight * 0.72;
      setScrolledIntoCream(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [stage, activeChapter]);

  useEffect(() => {
    return () => {
      romanticAudio.stop();
    };
  }, []);

  const handleLetterOpened = () => {
    void romanticAudio.start().then((ok) => {
      if (ok) {
        setMusicStarted(true);
        setIsMuted(false);
      }
    });
  };

  const handleToggleMusic = () => {
    if (!musicStarted) {
      void romanticAudio.start().then((ok) => {
        if (ok) {
          setMusicStarted(true);
          setIsMuted(false);
        }
      });
      return;
    }

    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    romanticAudio.setMuted(nextMuted);
  };

  const handleMuteBackgroundMusic = () => {
    if (musicStarted && !isMuted) {
      setIsMuted(true);
      romanticAudio.setMuted(true);
    }
  };

  const handleNavigateToChapter = (chapterId: ChapterId) => {
    setActiveChapter(chapterId);
    setStage('chapter');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleReopenLetter = () => {
    setStage('envelope');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const inspectedMilestone: TimelineMilestone | null = (() => {
    if (!inspectedPhoto) return null;
    if (inspectedPhoto.chapter === 'chapter-2') {
      return (
        DEFAULT_CHAPTER_TWO_DATA.seasonalMemories.find(
          (m) => m.id === inspectedPhoto.milestoneId,
        ) ?? null
      );
    }
    return (
      DEFAULT_CHAPTER_ONE_DATA.milestones.find(
        (m) => m.id === inspectedPhoto.milestoneId,
      ) ?? null
    );
  })();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#1A0E12]">
        {/* Persistent Cinematic 35mm Film Grain & Soft Vignette */}
        <FilmGrainOverlay />

        {/* Unobtrusive Chapters Index, Re-read Letter & Music Controls */}
        <AmbientControls
          isDarkBackdrop={!scrolledIntoCream}
          musicStarted={musicStarted}
          isMuted={isMuted}
          onToggleMusic={handleToggleMusic}
          showReopenLetter={stage === 'chapter'}
          onReopenLetter={handleReopenLetter}
          activeChapter={activeChapter}
          onOpenChapters={() => setIsChaptersModalOpen(true)}
        />

        <AnimatePresence mode="wait">
          {stage === 'envelope' ? (
            <EnvelopeIntro
              key="scene-envelope-intro"
              siteTitle={DEFAULT_CHAPTER_ONE_DATA.siteTitle}
              siteSubtitle={DEFAULT_CHAPTER_ONE_DATA.siteSubtitle}
              letter={DEFAULT_CHAPTER_ONE_DATA.loveLetter}
              onLetterOpened={handleLetterOpened}
              onContinueToChapter={() => handleNavigateToChapter('chapter-1')}
            />
          ) : activeChapter === 'chapter-1' ? (
            <ChapterOne
              key="scene-chapter-one"
              data={DEFAULT_CHAPTER_ONE_DATA}
              onInspectMilestone={(milestone) =>
                setInspectedPhoto({chapter: 'chapter-1', milestoneId: milestone.id})
              }
              onContinueToChapterTwo={() => handleNavigateToChapter('chapter-2')}
            />
          ) : activeChapter === 'chapter-2' ? (
            <ChapterTwo
              key="scene-chapter-two"
              data={DEFAULT_CHAPTER_TWO_DATA}
              onInspectMemory={(memory) =>
                setInspectedPhoto({chapter: 'chapter-2', milestoneId: memory.id})
              }
              onContinueToNext={() => handleNavigateToChapter('chapter-3')}
              onReturnToChapterOne={() => handleNavigateToChapter('chapter-1')}
            />
          ) : activeChapter === 'chapter-3' ? (
            <ChapterThree
              key="scene-chapter-three"
              data={DEFAULT_CHAPTER_THREE_DATA}
              onReplayFromBeginning={() => handleNavigateToChapter('chapter-4')}
              onReturnToChapterTwo={() => handleNavigateToChapter('chapter-2')}
            />
          ) : (
            <ChapterFour
              key="scene-chapter-four"
              data={DEFAULT_CHAPTER_FOUR_DATA}
              isMusicPlayingUnmuted={musicStarted && !isMuted}
              onMuteBackgroundMusic={handleMuteBackgroundMusic}
              onReplayFromBeginning={handleReopenLetter}
              onReturnToChapterThree={() => handleNavigateToChapter('chapter-3')}
            />
          )}
        </AnimatePresence>

        {/* Fullscreen Polaroid Lightbox */}
        <PolaroidLightbox
          milestone={inspectedMilestone}
          onClose={() => setInspectedPhoto(null)}
        />

        {/* Chapters Archive Modal */}
        <ChapterTwoPreviewModal
          isOpen={isChaptersModalOpen}
          activeChapter={activeChapter}
          onSelectChapter={handleNavigateToChapter}
          onClose={() => setIsChaptersModalOpen(false)}
          onReturnToTop={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          onReopenLetter={handleReopenLetter}
        />
      </div>
    </MotionConfig>
  );
}
