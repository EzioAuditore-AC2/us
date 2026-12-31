export type ChapterId = 'chapter-1' | 'chapter-2' | 'chapter-3' | 'chapter-4';

export type ChapterStatus = 'available' | 'upcoming';

export interface ChapterMeta {
  id: ChapterId;
  romanNumeral: string;
  title: string;
  subtitle: string;
  yearLabel: string;
  status: ChapterStatus;
  summary: string;
}

export interface LoveLetterContent {
  envelopeTo: string;
  envelopeFrom: string;
  envelopePostmark: string;
  salutation: string;
  openingTypewriterLine: string;
  paragraphs: string[];
  closingSignatureLabel: string;
  signatureName: string;
}

export interface TimelineMilestone {
  id: string;
  romanIndex: string;
  milestoneLabel: string;
  title: string;
  datePlaceholder: string;
  locationPlaceholder: string;
  storyPlaceholder: string;
  handwrittenCaption: string;
  handwrittenNote: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  imageFit?: 'cover' | 'contain';
  frameAspect?: 'square' | 'portrait';
  tiltDegrees: number;
  tapeVariant: 'dusty' | 'gold';
  stampText: string;
}

export interface ClosingLetterContent {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  closingSignoff: string;
  signatureName: string;
  dateStamp: string;
}

export interface ChapterOneContent {
  siteTitle: string;
  siteSubtitle: string;
  chapterLabel: string;
  chapterTitle: string;
  chapterEpigraph: string;
  heroBackdropSrc: string;
  heroBackdropAlt: string;
  loveLetter: LoveLetterContent;
  milestones: TimelineMilestone[];
  closing: ClosingLetterContent;
  nextChapterButtonLabel: string;
}

export interface KeepsakeNoteSlip {
  id: string;
  indexLabel: string;
  promptTitle: string;
  notePlaceholder: string;
  dateHint: string;
  tiltDegrees: number;
}

export interface ChapterTwoContent {
  siteTitle: string;
  siteSubtitle: string;
  chapterLabel: string;
  chapterTitle: string;
  chapterEpigraph: string;
  heroBackdropSrc: string;
  heroBackdropAlt: string;
  seasonsIntroEyebrow: string;
  seasonsIntroHeading: string;
  seasonsIntroBody: string;
  seasonalMemories: TimelineMilestone[];
  littleThingsEyebrow: string;
  littleThingsHeading: string;
  littleThingsSubtitle: string;
  littleThingsNotes: KeepsakeNoteSlip[];
  closing: ClosingLetterContent;
  nextChapterButtonLabel: string;
}

export interface LifetimePromise {
  id: string;
  romanIndex: string;
  title: string;
  promisePlaceholder: string;
  vowTag: string;
}

export interface ChapterThreeContent {
  siteTitle: string;
  siteSubtitle: string;
  chapterLabel: string;
  chapterTitle: string;
  chapterEpigraph: string;
  heroBackdropSrc: string;
  heroBackdropAlt: string;
  promisesEyebrow: string;
  promisesHeading: string;
  promisesSubtitle: string;
  promises: LifetimePromise[];
  closing: ClosingLetterContent;
  replayButtonLabel: string;
}

export interface ChapterFourContent {
  siteTitle: string;
  siteSubtitle: string;
  chapterLabel: string;
  chapterTitle: string;
  chapterEpigraph: string;
  heroBackdropSrc: string;
  heroBackdropAlt: string;
  screeningEyebrow: string;
  screeningHeading: string;
  screeningSubtitle: string;
  youtubeUrl: string;
  filmTitle: string;
  filmDatePlaceholder: string;
  filmDedicationNote: string;
  handwrittenCaption: string;
  closing: ClosingLetterContent;
  replayButtonLabel: string;
}
