import type {ChapterTwoContent} from '../types/chapters';

/**
 * ============================================================================
 * CHAPTER II: A YEAR WITH YOU — STORY DATA
 * ============================================================================
 * Permanently saved Chapter II epigraph, quarterly collages, favorite ordinary
 * day photo, stories, pinned margin notes, and closing letter for Hayzle.
 * ============================================================================
 */
export const DEFAULT_CHAPTER_TWO_DATA: ChapterTwoContent = {
  siteTitle: 'In Every Lifetime',
  siteSubtitle: '2026: A Year of Loving You',
  chapterLabel: 'Chapter II',
  chapterTitle: 'A Year With You',
  chapterEpigraph:
    "And I'd give up forever to touch you\n'Cause I know that you feel me somehow\nYou're the closest to Heaven that I'll ever be\nAnd I don't wanna go home right now",
  heroBackdropSrc: '/src/assets/images/chapter2_hero_backdrop_1798674705086.jpg',
  heroBackdropAlt:
    'Warm golden sunlight falling across a wooden table, an open cotton journal, and dried burgundy roses',

  seasonsIntroEyebrow: 'First to Fourth Quarter · 2026',
  seasonsIntroHeading: 'The Year We Kept in Polaroids',
  seasonsIntroBody:
    'Move through the four quarters of our year together — filter by quarter or scroll slowly through the photographs and margin notes we gathered along the way.',

  seasonalMemories: [
    {
      id: 'quarter-1',
      romanIndex: '01',
      milestoneLabel: 'First Quarter',
      title: 'How Our Year Began',
      datePlaceholder: 'Jan – Mar 2026',
      locationPlaceholder: 'Baguio City and La Trinidad',
      storyPlaceholder:
        '2026 Started with hope and happiness. I remember last January 4 when you chat me and I responded the other day. because last January 2, I was so devastated finding hope. And there you are, my hope, my love, my everything. We met at BSU went to Valleywood and after that, we eat sa Jollibee. Since then, dreams and hope grows. I remember when I came to Baguio last March, I am so happy we have a couple shirt huhu. That was a priceless moment.',
      handwrittenCaption: 'starting the year right beside you',
      handwrittenNote: 'for the keepss <3',
      imageSrc: '/assets/aistudio/chapter2_q1.jpg',
      imageAlt: 'First Quarter 2026 photo collage of our dates, smiles, and adventures together',
      imageFit: 'contain',
      frameAspect: 'portrait',
      tiltDegrees: -2.2,
      tapeVariant: 'gold',
      stampText: 'Q1 · 2026',
    },
    {
      id: 'quarter-2',
      romanIndex: '02',
      milestoneLabel: 'Second Quarter',
      title: 'Slow Afternoons & Growing Closer',
      datePlaceholder: 'Apr – Jun 2026',
      locationPlaceholder: 'La Trinidad and Baguio City',
      storyPlaceholder:
        'After a few weeks, I came back from Isabela to Baguio City. I am excited because I can stay longer due to my school activities :P. But, at the back of my mind, I am happy because I can spend more time with you. We went to Mt. Camisong, we went to Sizzling Plate, Sundo galing DOST, and sa may Strawberry farm where I gave you Cinnamoroll',
      handwrittenCaption: 'bright days spent together',
      handwrittenNote: 'Cinnamoroll QTPie',
      imageSrc: '/assets/aistudio/chapter2_q2.jpg',
      imageAlt:
        'Second Quarter 2026 photo collage including birthday celebration, sweet treats, and dates together',
      imageFit: 'contain',
      frameAspect: 'portrait',
      tiltDegrees: 2.3,
      tapeVariant: 'dusty',
      stampText: 'Q2 · 2026',
    },
    {
      id: 'quarter-3',
      romanIndex: '03',
      milestoneLabel: 'Third Quarter',
      title: 'Midyear Light & Adventures',
      datePlaceholder: 'Jul – Sep 2026',
      locationPlaceholder: 'Baguio City and La Trinidad',
      storyPlaceholder:
        "This Quarter, I struggled a lot. I thank my love, Hayzle for being here always. Though I strugged in health, she's the one who cheers for me. You're the one who's with me when I am struggling kasi nga mataas yung Blood Sugar huhu. You're the one who comforted and cheered me sa first day ko at Rimes. Nakasama pa kita hanggang August. And andito ka nag cheer up saakin and comfort noong na hospital si papa, even nung September huhu :( sad nga lang kasi wala ako noong birthday mo. Sad lang kasi di kita nakita this September",
      handwrittenCaption: 'chasing golden light together',
      handwrittenNote: 'Natusukan nga, nadalawahan pa',
      imageSrc: '/assets/aistudio/chapter2_q3.jpg',
      imageAlt:
        'Third Quarter 2026 photo collage of arcade plushies, ice cream, dates, and a handwritten letter',
      imageFit: 'contain',
      frameAspect: 'portrait',
      tiltDegrees: -1.9,
      tapeVariant: 'gold',
      stampText: 'Q3 · 2026',
    },
    {
      id: 'quarter-4',
      romanIndex: '04',
      milestoneLabel: 'Fourth Quarter',
      title: 'Year-End Warmth & Gratitude',
      datePlaceholder: 'Oct – Dec 2026',
      locationPlaceholder: 'Finally, I met your mother',
      storyPlaceholder:
        'We finally met after a few months noong October, kumain pa tayo, nag steak, nag Burnham, nag buko. I love you so much love ko at hindi mo ako iniwan dito. Nasobrahan ko ang pag hihirap mo noong quarter na ito pero andito ka para saakin. This December, I enjoyed a lot being with you. Sa BSU Compound xmas events, milktea na 30 mins pero walang yelo, and syempre crazy hunt sa gentamicin huhu. Love ko.. I loveyousomuch!!! mahal na mahal kitaaa.. sabay natin tawirin ang 2027?? if yes, what quarter ang favorite mo and i seset natin ang Nicknames and Theme sa Messenger',
      handwrittenCaption: 'ending the year still choosing you',
      handwrittenNote: 'Qt talaga ng bbq',
      imageSrc: '/assets/aistudio/chapter2_q4.jpg',
      imageAlt: 'Fourth Quarter 2026 photo collage of our year-end memories together',
      imageFit: 'contain',
      frameAspect: 'portrait',
      tiltDegrees: 2.0,
      tapeVariant: 'dusty',
      stampText: 'Q4 · 2026',
    },
    {
      id: 'favorite-ordinary-day',
      romanIndex: '05',
      milestoneLabel: 'Ordinary Day',
      title: 'Our Favorite Unplanned Day',
      datePlaceholder: 'October 23, 2026',
      locationPlaceholder: 'MAM-IS',
      storyPlaceholder:
        'I remember this na hindi natin na plan ang I meet si Mother mo. But ito yung pinaka super duper assurance mo saakin noon huhu. I am thankful kasi andyan ka, at andyan si mama mo and SUPERR DUPER BEST MEETING KO ITOO',
      handwrittenCaption: 'ordinary days, extraordinary with you',
      handwrittenNote: 'yeyyyyyy soon legal na',
      imageSrc: '/assets/aistudio/favorite-ordinary-day_3393240f.jpg',
      imageAlt:
        'Smiling together at MAM-IS café with Hayzle and her mom in front of colorful paintings',
      tiltDegrees: -1.5,
      tapeVariant: 'gold',
      stampText: 'EVERYDAY US',
    },
  ],

  littleThingsEyebrow: 'Pinned Margin Notes',
  littleThingsHeading: 'Little Things I Loved About You This Year',
  littleThingsSubtitle:
    'Small handwritten keepsakes for the quiet habits, shared jokes, and moments that never needed a special occasion.',

  littleThingsNotes: [
    {
      id: 'note-laugh',
      indexLabel: '01',
      promptTitle: 'A Moment That Made Us Laugh',
      notePlaceholder:
        'Naalala ko HAHAHAHA noong March iniinggit natin si Kate, ito namang si kate Bitter na Bitter HAHAHHAHA haysttt tapos si Jewel sobrang active',
      dateHint: 'March 2026',
      tiltDegrees: -1.4,
    },
    {
      id: 'note-kindness',
      indexLabel: '02',
      promptTitle: 'Something Small You Did',
      notePlaceholder:
        'This is not small thing you did, wala kang small thing na ginawa. Nagulat ako nito bigla kang naghuhugas ng plato kila ate T_T',
      dateHint: 'April 2026',
      tiltDegrees: 1.2,
    },
    {
      id: 'note-home',
      indexLabel: '03',
      promptTitle: 'Where You Felt Like Home',
      notePlaceholder:
        "I remember noong nasa Kenny Roger's Tayo.. Sabi mo ang mahal bakit? Deserve ko ba ito? OO love deserve mo. Deserve na Deserve mo at sobra sobra pa.. huhu Mahal na mahal kita love ko. and Siguro you felt like home saakin nung pinakilala kita sa side ko",
      dateHint: 'July 2026',
      tiltDegrees: 1.0,
    },
    {
      id: 'note-grateful',
      indexLabel: '04',
      promptTitle: 'Most Grateful For This Year',
      notePlaceholder:
        "Kahit mahirap at andami nating Away, Grateful ako this December kasi we stayed. We stayed kahit andaming struggles, andaming hirap. Tiisin, name it. I am gratfeul this year because i have you.. Mai Hayzle Alexis. I want to stay with you forever. I don't regret the moment I fell in love with you. And if I repeat my life, I will find you",
      dateHint: 'December 2026',
      tiltDegrees: -1.1,
    },
  ],

  closing: {
    eyebrow: 'End of Chapter II',
    heading: 'Thank You for This Whole Year',
    paragraphs: [
      "Looking back at everything we went through this year, I realize how much we've grown, both as individuals and as a couple. We've had beautiful days, difficult nights, misunderstandings, and moments when we struggled to understand each other. I know there were times when I could have been more patient, more understanding, and more careful with your feelings. I'm sorry for those moments, my love. Thank you for all the happiness you've brought into my life and for every little memory we've created together. Even the simplest moments with you have become memories I want to keep. If there's one thing I'll always be grateful for about 2026, it's that I got to spend a part of my life loving you, Hayzle.",
      "As we leave 2026 behind, I hope we carry everything we've learned into the years ahead. I want more ordinary days with you, more random conversations, more laughter, and more opportunities to make you feel loved. I know I can't promise that we'll never have misunderstandings again, but I want to become better at handling them with patience, kindness, and understanding. I want you to feel that your feelings matter to me, even when we don't agree. I still have a lot to learn, and I want my actions to show you how much you mean to me. Thank you for being such a special part of my year, my love. Of all the things I could wish for in 2027, one of my deepest hopes is that we get to create more beautiful memories together. I love you, Hayzle. More than I sometimes know how to put into words.",
    ],
    closingSignoff: 'Loving you through every month of the year,',
    signatureName: 'Isaac Angelo',
    dateStamp: '2026 · Chapter II Keepsake',
  },

  nextChapterButtonLabel: 'Continue to Chapter III — Every Lifetime After',
};
