import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useSpring} from 'framer-motion';
import type {TimelineMilestone} from '../types/chapters';
import {PolaroidFrame} from './PolaroidFrame';
import {
  GoldFiligreeDivider,
  PressedBotanicalSprig,
  VintagePostmarkStamp,
} from './ScrapbookAccents';

interface StoryTimelineProps {
  milestones: TimelineMilestone[];
  onInspectMilestone: (milestone: TimelineMilestone) => void;
}

export function StoryTimeline({
  milestones,
  onInspectMilestone,
}: StoryTimelineProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 75%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const handleJumpToMilestone = (id: string) => {
    const el = document.getElementById(`milestone-${id}`);
    el?.scrollIntoView({behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center'});
  };

  return (
    <section
      id="chapter-one-timeline"
      aria-label="Our beginning storytelling timeline"
      className="paper-texture relative w-full overflow-hidden py-20 text-[#2B1B1E] sm:py-28"
    >
      {/* Gentle ambient floral light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-32 h-96 w-96 rounded-full bg-[#D5ACAB]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] bottom-48 h-96 w-96 rounded-full bg-[#D5B680]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Timeline Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.4}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">
            Five Moments That Started Everything
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            A Scrapbook of Firsts
          </h2>
          <GoldFiligreeDivider className="mt-5" />
          <p className="mt-5 text-sm leading-[1.85] text-[#573F43] sm:text-base">
            Select any Polaroid frame to inspect it up close, or scroll slowly through the five
            milestones that turned two paths into one story.
          </p>
        </motion.div>

        {/* Clean Single-Line Editorial Chapter Moment Index (Zero Pills) */}
        <nav
          aria-label="Timeline milestones"
          className="mt-10 border-y border-[#B89356]/25 py-4"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs tracking-wide text-[#573F43] sm:gap-x-9 sm:text-sm">
            {milestones.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleJumpToMilestone(item.id)}
                  className="group inline-flex min-h-[36px] items-center gap-2 border-b border-transparent pb-0.5 transition-colors hover:border-[#6E1E2B]/60 hover:text-[#6E1E2B] whitespace-nowrap shrink-0"
                >
                  <span className="font-display text-sm italic text-[#8F6E38]">
                    {item.romanIndex}.
                  </span>
                  <span>{item.milestoneLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Timeline Spine & Five Alternating Memory Rows */}
        <div ref={timelineRef} className="relative mt-16 sm:mt-24">
          {/* Vertical Antique Gold Timeline Thread (Desktop Centered, Mobile Left) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-8 left-4 w-px bg-[#B89356]/22 lg:left-1/2 lg:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: 'top center',
            }}
            className="pointer-events-none absolute top-4 bottom-8 left-4 w-px bg-gradient-to-b from-[#6E1E2B] via-[#B89356] to-[#6E1E2B] lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-24 sm:space-y-32">
            {milestones.map((milestone, index) => {
              const isPhotoRight = index % 2 === 1;

              return (
                <article
                  key={milestone.id}
                  id={`milestone-${milestone.id}`}
                  className="relative grid grid-cols-1 items-center gap-10 pl-10 sm:pl-12 lg:grid-cols-12 lg:gap-14 lg:pl-0"
                >
                  {/* Milestone Knot on the Gold Spine */}
                  <div
                    aria-hidden="true"
                    className="absolute top-2 left-[11px] z-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[#6E1E2B] bg-[#FAF5EE] shadow-[0_0_0_5px_#FAF5EE] lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#6E1E2B]" />
                  </div>

                  {/* Polaroid Frame Column */}
                  <div
                    className={`relative lg:col-span-6 ${
                      isPhotoRight ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                    }`}
                  >
                    <PolaroidFrame
                      milestone={milestone}
                      onInspect={onInspectMilestone}
                    />

                    {/* Subtle Scrapbook Botanical Accent beside select Polaroids */}
                    {index === 0 && (
                      <PressedBotanicalSprig className="pointer-events-none absolute -bottom-10 -left-4 hidden h-32 w-24 -rotate-12 text-[#9D686C]/32 lg:block" />
                    )}
                    {index === 2 && (
                      <PressedBotanicalSprig className="pointer-events-none absolute -top-10 -right-2 hidden h-32 w-24 rotate-[18deg] text-[#8F6E38]/30 lg:block" />
                    )}
                    {index === 4 && (
                      <PressedBotanicalSprig className="pointer-events-none absolute -right-4 -bottom-10 hidden h-32 w-24 rotate-[28deg] text-[#6E1E2B]/26 lg:block" />
                    )}
                  </div>

                  {/* Editorial Memory Narrative Column */}
                  <motion.div
                    initial={{opacity: 0, y: 24}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.25}}
                    transition={{duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
                    className={`relative lg:col-span-6 ${
                      isPhotoRight
                        ? 'lg:order-1 lg:pr-12 lg:text-right'
                        : 'lg:order-2 lg:pl-12 lg:text-left'
                    }`}
                  >
                    {/* Quiet unboxed metadata line */}
                    <div
                      className={`flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] text-[#8F6E38] ${
                        isPhotoRight ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      <span className="font-display text-base italic text-[#6E1E2B]">
                        {milestone.romanIndex}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{milestone.milestoneLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{milestone.datePlaceholder}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-4xl leading-[1.15]">
                      {milestone.title}
                    </h3>

                    <p className="mt-2 text-xs italic tracking-wide text-[#7A6165]">
                      {milestone.locationPlaceholder}
                    </p>

                    <div
                      className={`my-5 h-px w-16 bg-[#B89356]/50 ${
                        isPhotoRight ? 'lg:ml-auto' : ''
                      }`}
                    />

                    <p className="max-w-prose text-[15px] leading-[1.9] text-[#573F43] sm:text-base lg:inline-block">
                      {milestone.storyPlaceholder}
                    </p>

                    {/* Handwritten Scrapbook Margin Note & Vintage Stamp */}
                    <div
                      className={`mt-7 flex flex-wrap items-center gap-5 ${
                        isPhotoRight ? 'lg:flex-row-reverse' : 'lg:flex-row'
                      }`}
                    >
                      <div className="relative max-w-xs border border-[#B89356]/28 bg-[#FDFBF7]/90 px-4 py-3 shadow-xs">
                        <p className="font-handwriting text-xl leading-snug text-[#6E1E2B]">
                          {milestone.handwrittenNote}
                        </p>
                      </div>

                      <VintagePostmarkStamp
                        label={milestone.stampText}
                        className={isPhotoRight ? '-rotate-6' : 'rotate-6'}
                      />
                    </div>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
