import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import type {TimelineMilestone} from '../types/chapters';
import {PolaroidFrame} from './PolaroidFrame';
import {
  GoldFiligreeDivider,
  PressedBotanicalSprig,
  VintagePostmarkStamp,
} from './ScrapbookAccents';

interface SeasonalChronicleProps {
  eyebrow: string;
  heading: string;
  body: string;
  memories: TimelineMilestone[];
  onInspectMemory: (memory: TimelineMilestone) => void;
}

export function SeasonalChronicle({
  eyebrow,
  heading,
  body,
  memories,
  onInspectMemory,
}: SeasonalChronicleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleMemories =
    selectedFilter === 'all'
      ? memories
      : memories.filter((item) => item.id === selectedFilter);

  return (
    <section
      id="chapter-two-seasons"
      aria-label="A Year With You quarterly memories"
      className="paper-texture relative w-full overflow-hidden py-20 text-[#2B1B1E] sm:py-28"
    >
      {/* Warm ambient sunlit glow washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-28 h-96 w-96 rounded-full bg-[#D5B680]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-32 -left-28 h-96 w-96 rounded-full bg-[#D5ACAB]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.4}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            {heading}
          </h2>
          <GoldFiligreeDivider className="mt-5" />
          <p className="mt-5 text-sm leading-[1.85] text-[#573F43] sm:text-base">
            {body}
          </p>
        </motion.div>

        {/* Interactive Quarter Filter Tabs (Clean Editorial Controls, Zero Pill Clutter) */}
        <div
          role="tablist"
          aria-label="Filter memories by quarter"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 border-y border-[#B89356]/25 py-3.5 sm:gap-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
              selectedFilter === 'all'
                ? 'bg-[#6E1E2B] text-[#FAF5EE]'
                : 'text-[#573F43] hover:bg-[#F3EAE0] hover:text-[#2B1B1E]'
            }`}
          >
            All Moments
          </button>

          {memories.map((item) => {
            const isActive = selectedFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFilter(item.id)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  isActive
                    ? 'bg-[#6E1E2B] text-[#FAF5EE]'
                    : 'text-[#573F43] hover:bg-[#F3EAE0] hover:text-[#2B1B1E]'
                }`}
              >
                <span
                  className={`font-display italic ${
                    isActive ? 'text-[#E8D3AD]' : 'text-[#8F6E38]'
                  }`}
                >
                  {item.romanIndex}.
                </span>
                <span>{item.milestoneLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Alternating Seasonal Polaroid Spreads */}
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-28">
          <AnimatePresence mode="popLayout">
            {visibleMemories.map((memory, index) => {
              const isPhotoRight = index % 2 === 1;
              return (
                <motion.article
                  key={memory.id}
                  layout={!prefersReducedMotion}
                  initial={{opacity: 0, y: 22}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -14}}
                  transition={{duration: 0.65, ease: [0.22, 1, 0.36, 1]}}
                  className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Polaroid Photo Column */}
                  <div
                    className={`relative lg:col-span-6 ${
                      isPhotoRight ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                    }`}
                  >
                    <PolaroidFrame
                      milestone={memory}
                      onInspect={onInspectMemory}
                    />

                    {index % 2 === 0 && (
                      <PressedBotanicalSprig className="pointer-events-none absolute -bottom-10 -left-4 hidden h-32 w-24 -rotate-12 text-[#8F6E38]/28 lg:block" />
                    )}
                    {index % 2 === 1 && (
                      <PressedBotanicalSprig className="pointer-events-none absolute -top-9 -right-3 hidden h-32 w-24 rotate-[16deg] text-[#9D686C]/28 lg:block" />
                    )}
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`relative lg:col-span-6 ${
                      isPhotoRight
                        ? 'lg:order-1 lg:pr-10 lg:text-right'
                        : 'lg:order-2 lg:pl-10 lg:text-left'
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] text-[#8F6E38] ${
                        isPhotoRight ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      <span className="font-display text-base italic text-[#6E1E2B]">
                        {memory.romanIndex}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{memory.milestoneLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{memory.datePlaceholder}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-4xl leading-[1.15]">
                      {memory.title}
                    </h3>

                    <p className="mt-2 text-xs italic tracking-wide text-[#7A6165]">
                      {memory.locationPlaceholder}
                    </p>

                    <div
                      className={`my-5 h-px w-16 bg-[#B89356]/50 ${
                        isPhotoRight ? 'lg:ml-auto' : ''
                      }`}
                    />

                    <p className="max-w-prose text-[15px] leading-[1.9] text-[#573F43] sm:text-base lg:inline-block">
                      {memory.storyPlaceholder}
                    </p>

                    <div
                      className={`mt-7 flex flex-wrap items-center gap-5 ${
                        isPhotoRight ? 'lg:flex-row-reverse' : 'lg:flex-row'
                      }`}
                    >
                      <div className="relative max-w-xs border border-[#B89356]/28 bg-[#FDFBF7]/90 px-4 py-3 shadow-xs">
                        <p className="font-handwriting text-xl leading-snug text-[#6E1E2B]">
                          {memory.handwrittenNote}
                        </p>
                      </div>

                      <VintagePostmarkStamp
                        label={memory.stampText}
                        className={isPhotoRight ? '-rotate-6' : 'rotate-6'}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
