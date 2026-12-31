import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, ArrowUp, MailOpen, X} from 'lucide-react';
import {CHAPTER_REGISTRY} from '../chapters/chapterRegistry';
import type {ChapterId} from '../types/chapters';
import {GoldFiligreeDivider} from './ScrapbookAccents';

interface ChapterTwoPreviewModalProps {
  isOpen: boolean;
  activeChapter: ChapterId;
  onSelectChapter: (chapterId: ChapterId) => void;
  onClose: () => void;
  onReturnToTop: () => void;
  onReopenLetter: () => void;
}

export function ChapterTwoPreviewModal({
  isOpen,
  activeChapter,
  onSelectChapter,
  onClose,
  onReturnToTop,
  onReopenLetter,
}: ChapterTwoPreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="chapter-archive-curtain"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.3}}
          role="dialog"
          aria-modal="true"
          aria-label="Chapters keepsake index"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E12]/88 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, y: 20, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.96}}
            transition={{duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="paper-texture relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[#D5B680]/45 px-6 py-10 text-[#2B1B1E] shadow-2xl sm:px-11 sm:py-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chapters index"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B89356]/35 bg-[#FAF5EE] text-[#2B1B1E] transition-colors hover:bg-[#6E1E2B] hover:text-[#FAF5EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="text-center">
              <p className="text-xs tracking-[0.22em] text-[#8F6E38]">
                In Every Lifetime · 2026
              </p>
              <h2 className="mt-2.5 font-display text-3xl text-[#2B1B1E] sm:text-4xl">
                Chapters of Our Story
              </h2>
              <GoldFiligreeDivider className="mt-4" />
              <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.85] text-[#573F43]">
                Move freely across all four chapters of our 2026 keepsake, or revisit the sealed
                opening love letter anytime.
              </p>
            </div>

            {/* Interactive Editorial Table of Chapters */}
            <div className="mt-8 divide-y divide-[#B89356]/25 border-y border-[#B89356]/25">
              {CHAPTER_REGISTRY.map((chapter) => {
                const isCurrent = chapter.id === activeChapter;
                const isAvailable = chapter.status === 'available';

                return (
                  <div
                    key={chapter.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="font-display text-xl text-[#2B1B1E]">
                        <span className="italic text-[#6E1E2B]">
                          Chapter {chapter.romanNumeral}
                        </span>
                        <span className="mx-2 text-[#B89356]" aria-hidden="true">
                          —
                        </span>
                        <span>{chapter.title}</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#7A6165]">
                        {chapter.summary}
                      </p>
                    </div>

                    {isAvailable ? (
                      isCurrent ? (
                        <span className="shrink-0 text-xs font-medium tracking-[0.14em] text-[#6E1E2B] whitespace-nowrap">
                          Now Reading
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectChapter(chapter.id);
                          }}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#6E1E2B]/40 px-4 py-1.5 text-xs font-medium tracking-wide text-[#6E1E2B] transition-colors hover:bg-[#6E1E2B] hover:text-[#FAF5EE] whitespace-nowrap"
                        >
                          <span>Open Chapter</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )
                    ) : (
                      <span className="shrink-0 text-xs tracking-[0.14em] text-[#8F6E38] whitespace-nowrap">
                        Coming Next
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReopenLetter();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6E1E2B]/35 px-5 py-2.5 text-xs font-medium tracking-wide text-[#6E1E2B] transition-colors hover:bg-[#6E1E2B] hover:text-[#FAF5EE] whitespace-nowrap shrink-0"
              >
                <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-read Opening Letter</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReturnToTop();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6E1E2B] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF5EE] transition-colors hover:bg-[#8A2838] whitespace-nowrap shrink-0"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Top of Chapter</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
