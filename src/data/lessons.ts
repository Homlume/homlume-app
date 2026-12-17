/**
 * SAMPLE lesson list and one sample lesson, copied from the Figma screens.
 * Real lesson text comes in build step 3 (lessons). Facts here have not been
 * checked yet and must be reviewed before launch.
 */

export type LessonSection =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'tip'; title: string; text: string };

export type Lesson = {
  id: number;
  title: string;
  /** Longer title used at the top of the lesson page */
  headline?: string;
  /** Title used on the Home "Next step" card, if different */
  nextTitle?: string;
  /** Short description used on the Home "Next step" card */
  summary?: string;
  minutes: number;
  sections?: LessonSection[];
};

export const PATH_TITLE = 'What owning a home really involves';

export const lessons: Lesson[] = [
  { id: 1, title: 'Is owning right for you now?', minutes: 5 },
  { id: 2, title: 'The real costs of owning', minutes: 7 },
  {
    id: 3,
    title: 'Closing costs',
    headline: 'Closing costs: money you need beyond the down payment',
    nextTitle: 'Closing costs beyond the down payment',
    summary: 'Lawyer fees, title registration, inspection and more.',
    minutes: 6,
    sections: [
      {
        kind: 'paragraph',
        text: 'The down payment is not the only cost of buying a home. On closing day you also pay for legal work, registering the home in your name, and a few other items.',
      },
      {
        kind: 'list',
        title: 'Common closing costs',
        items: [
          'Lawyer’s fees and disbursements',
          'Land title registration fee',
          'Home inspection (before you buy)',
          'Property tax and utility adjustments',
          'Home insurance (lenders usually require it)',
        ],
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'CMHC suggests setting aside 1.5% to 4% of the purchase price for closing costs.',
      },
    ],
  },
  { id: 4, title: 'How mortgages work', minutes: 8 },
  { id: 5, title: 'Property taxes and utilities', minutes: 5 },
  { id: 6, title: 'Legal steps and your lawyer', minutes: 6 },
  { id: 7, title: 'Home insurance', minutes: 5 },
  { id: 8, title: 'Maintenance and repairs', minutes: 6 },
];

export function getLesson(id: number) {
  return lessons.find((l) => l.id === id);
}

/** SAMPLE extra task for the Home "This week" card. */
export const sampleTask = 'Write 3 questions to ask a lender';
