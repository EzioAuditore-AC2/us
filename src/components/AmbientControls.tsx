import {BookOpen, MailOpen, Volume2, VolumeX} from 'lucide-react';
import type {ChapterId} from '../types/chapters';

interface AmbientControlsProps {
  isDarkBackdrop: boolean;
  musicStarted: boolean;
  isMuted: boolean;
  onToggleMusic: () => void;
  showReopenLetter?: boolean;
  onReopenLetter?: () => void;
  activeChapter?: ChapterId;
  onOpenChapters?: () => void;
}

export function AmbientControls({
  isDarkBackdrop,
  musicStarted,
  isMuted,
  onToggleMusic,
  showReopenLetter = false,
  onReopenLetter,
  activeChapter,
  onOpenChapters,
}: AmbientControlsProps) {
  const surfaceClasses = isDarkBackdrop
    ? 'bg-[#1A0E12]/72 text-[#F8F1E7] border-[#D5B680]/25 hover:border-[#D5B680]/55'
    : 'bg-[#FAF5EE]/88 text-[#2B1B1E] border-[#B89356]/30 hover:border-[#6E1E2B]/45 shadow-sm';

  return (
    <div
      className="fixed top-4 right-4 z-50 flex items-center gap-2 sm:top-6 sm:right-6"
      role="region"
      aria-label="Keepsake controls"
    >
      {showReopenLetter && onOpenChapters && (
        <button
          type="button"
          onClick={onOpenChapters}
          className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs tracking-wide backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 ${surfaceClasses}`}
          aria-label="Open chapters index"
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {activeChapter === 'chapter-4'
              ? 'Chapter IV'
              : activeChapter === 'chapter-3'
                ? 'Chapter III'
                : activeChapter === 'chapter-2'
                  ? 'Chapter II'
                  : 'Chapter I'}
          </span>
        </button>
      )}

      {showReopenLetter && onReopenLetter && (
        <button
          type="button"
          onClick={onReopenLetter}
          className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs tracking-wide backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 ${surfaceClasses}`}
          aria-label="Read the opening love letter again"
        >
          <MailOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden md:inline">My Letter</span>
        </button>
      )}

      <button
        type="button"
        onClick={onToggleMusic}
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs tracking-wide backdrop-blur-md transition-colors duration-200 whitespace-nowrap shrink-0 ${surfaceClasses}`}
        aria-label={
          !musicStarted
            ? 'Play soft background music'
            : isMuted
              ? 'Unmute background music'
              : 'Mute background music'
        }
        aria-pressed={musicStarted && !isMuted}
      >
        {musicStarted && !isMuted ? (
          <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#B89356]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
        )}
        <span>{!musicStarted ? 'Music' : isMuted ? 'Muted' : 'Playing'}</span>
      </button>
    </div>
  );
}
