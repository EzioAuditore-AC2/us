import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Download, X} from 'lucide-react';
import type {TimelineMilestone} from '../types/chapters';

interface PolaroidLightboxProps {
  milestone: TimelineMilestone | null;
  onClose: () => void;
}

export function PolaroidLightbox({milestone, onClose}: PolaroidLightboxProps) {
  useEffect(() => {
    if (!milestone) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [milestone, onClose]);

  const handleDownloadPhoto = () => {
    if (!milestone) return;
    const link = document.createElement('a');
    link.href = milestone.imageSrc;
    link.download = `${milestone.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          key="polaroid-lightbox"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25}}
          role="dialog"
          aria-modal="true"
          aria-label={`${milestone.milestoneLabel} memory detail`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E12]/88 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 12}}
            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="paper-texture relative grid max-h-[92dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[4px] border border-[#D5B680]/40 p-5 shadow-2xl md:grid-cols-12 md:gap-8 md:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B89356]/35 bg-[#FAF5EE]/95 text-[#2B1B1E] transition-colors hover:bg-[#6E1E2B] hover:text-[#FAF5EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Enlarged Polaroid Print */}
            <div className="md:col-span-6">
              <div
                className={`polaroid-card mx-auto rounded-[3px] p-3 pb-5 sm:p-4 sm:pb-6 ${
                  milestone.frameAspect === 'portrait' ? 'max-w-[360px]' : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden ${
                    milestone.frameAspect === 'portrait'
                      ? 'aspect-[2/3] bg-[#FAF8F4]'
                      : 'aspect-square bg-[#2B1B1E]/10'
                  }`}
                >
                  <img
                    src={milestone.imageSrc}
                    alt={milestone.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full ${
                      milestone.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    } ${
                      milestone.imagePosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
                  <p className="font-handwriting text-2xl text-[#2B1B1E]">
                    {milestone.handwrittenCaption}
                  </p>
                  <span className="font-handwriting text-base text-[#7A6165]">
                    {milestone.datePlaceholder}
                  </span>
                </div>
              </div>
            </div>

            {/* Memory Narrative & Keepsake Download */}
            <div className="mt-6 flex flex-col justify-between md:col-span-6 md:mt-0 md:pr-8">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#8F6E38]">
                  <span>{milestone.romanIndex}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{milestone.milestoneLabel}</span>
                </p>

                <h3 className="mt-3 font-display text-3xl text-[#2B1B1E] sm:text-4xl leading-tight">
                  {milestone.title}
                </h3>

                <p className="mt-2.5 text-xs tracking-wide text-[#7A6165]">
                  <span>{milestone.datePlaceholder}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{milestone.locationPlaceholder}</span>
                </p>

                <div className="my-5 h-px w-16 bg-[#B89356]/45" />

                <p className="text-[15px] leading-[1.85] text-[#573F43]">
                  {milestone.storyPlaceholder}
                </p>

                <p className="mt-5 font-handwriting text-xl text-[#6E1E2B]">
                  “{milestone.handwrittenNote}”
                </p>
              </div>

              <div className="mt-8 border-t border-[#B89356]/25 pt-5">
                <button
                  type="button"
                  onClick={handleDownloadPhoto}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#B89356]/45 px-4 py-2 text-xs font-medium tracking-wide text-[#573F43] transition-colors hover:border-[#6E1E2B]/45 hover:text-[#2B1B1E] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download photo</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
