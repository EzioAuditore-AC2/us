import {motion, useReducedMotion} from 'framer-motion';
import type {KeepsakeNoteSlip} from '../types/chapters';
import {GoldFiligreeDivider, PressedBotanicalSprig} from './ScrapbookAccents';

interface LittleThingsNotesProps {
  eyebrow: string;
  heading: string;
  subtitle: string;
  notes: KeepsakeNoteSlip[];
}

export function LittleThingsNotes({
  eyebrow,
  heading,
  subtitle,
  notes,
}: LittleThingsNotesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Little things I loved about you this year"
      className="relative overflow-hidden border-y border-[#B89356]/22 bg-[#F3EAE0] py-20 text-[#2B1B1E] sm:py-28"
    >
      <PressedBotanicalSprig className="pointer-events-none absolute top-10 left-4 hidden h-44 w-28 -rotate-12 text-[#9D686C]/22 lg:block" />
      <PressedBotanicalSprig className="pointer-events-none absolute right-6 bottom-8 hidden h-44 w-28 rotate-[165deg] text-[#8F6E38]/22 lg:block" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.35}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.22em] text-[#8F6E38]">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-normal text-[#2B1B1E] sm:text-5xl leading-[1.12]">
            {heading}
          </h2>
          <GoldFiligreeDivider className="mt-5" />
          <p className="mt-5 text-sm leading-[1.85] text-[#573F43] sm:text-base">
            {subtitle}
          </p>
        </motion.div>

        {/* Four Pinned Handwritten Keepsake Note Slips */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10">
          {notes.map((note, idx) => {
            const restRotate = prefersReducedMotion ? 0 : note.tiltDegrees;
            const tapeClass = idx % 2 === 0 ? 'washi-tape-dusty' : 'washi-tape-gold';

            return (
              <motion.article
                key={note.id}
                initial={{opacity: 0, y: 22, rotate: restRotate * 1.4}}
                whileInView={{opacity: 1, y: 0, rotate: restRotate}}
                viewport={{once: true, amount: 0.25}}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {rotate: 0, y: -4, transition: {duration: 0.24}}
                }
                className="relative rounded-[3px] border border-[#B89356]/30 bg-[#FDFBF7] px-6 py-8 shadow-[0_14px_30px_-16px_rgba(43,27,30,0.22)] sm:px-8 sm:py-9"
              >
                {/* Scrapbook Washi Tape Strip */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-1 ${tapeClass}`}
                />

                <div className="flex items-center justify-between text-xs tracking-[0.16em] text-[#8F6E38]">
                  <span className="font-display text-base italic text-[#6E1E2B]">
                    {note.indexLabel}
                  </span>
                  <span className="tabular-nums">{note.dateHint}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-normal text-[#2B1B1E] sm:text-[1.7rem] leading-snug">
                  {note.promptTitle}
                </h3>

                <div className="my-4 h-px w-12 bg-[#B89356]/40" />

                <p className="font-handwriting text-2xl leading-relaxed text-[#573F43]">
                  {note.notePlaceholder}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
