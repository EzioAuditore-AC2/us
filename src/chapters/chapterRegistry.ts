import type {ChapterMeta} from '../types/chapters';

/**
 * Multi-chapter registry structured for seamless expansion.
 * Add new chapters here as they are written and wire their view in App.tsx.
 */
export const CHAPTER_REGISTRY: ChapterMeta[] = [
  {
    id: 'chapter-1',
    romanNumeral: 'I',
    title: 'The Beginning of Us',
    subtitle: 'First glances, quiet conversations, and the day we began',
    yearLabel: 'Chapter I',
    status: 'available',
    summary:
      'A sealed letter and five vintage Polaroid memories honoring how our story first began.',
  },
  {
    id: 'chapter-2',
    romanNumeral: 'II',
    title: 'A Year With You',
    subtitle: 'Twelve months of ordinary magic across all four quarters of 2026',
    yearLabel: 'Chapter II',
    status: 'available',
    summary:
      'A quarter-by-quarter Polaroid chronicle and handwritten keepsake notes celebrating our year side by side.',
  },
  {
    id: 'chapter-3',
    romanNumeral: 'III',
    title: 'Every Lifetime After',
    subtitle: 'Five wax-sealed promises and the letter we carry forward',
    yearLabel: 'Chapter III',
    status: 'available',
    summary:
      'Interactive wax-sealed vows and a heartfelt closing letter for all the years ahead.',
  },
  {
    id: 'chapter-4',
    romanNumeral: 'IV',
    title: 'A Message For You',
    subtitle: 'A personal video message from Isaac Angelo',
    yearLabel: 'Chapter IV',
    status: 'available',
    summary: 'A quiet screening room dedicated to my video message for you.',
  },
];
