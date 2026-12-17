/**
 * The home buying checklist (Tools tab). Plain steps in the order most buyers do them.
 * Each item can point to the lesson that explains it. Item ids are saved in the
 * checklist_progress table, so never change an id once people have ticked it;
 * add a new item instead.
 */
export type ChecklistItem = { id: string; text: string; lessonId?: number };
export type ChecklistStage = { title: string; items: ChecklistItem[] };

export const checklist: ChecklistStage[] = [
  {
    title: 'Get ready',
    items: [
      { id: 'credit-report', text: 'Get your free credit report and check it for mistakes' },
      { id: 'budget', text: 'Write down your monthly budget and debts', lessonId: 2 },
      {
        id: 'savings',
        text: 'Save for the down payment and closing costs',
        lessonId: 4,
      },
      { id: 'fhsa', text: 'Look at first-time buyer programs and savings accounts (FHSA, RRSP)' },
    ],
  },
  {
    title: 'Get your mortgage ready',
    items: [
      { id: 'calculator', text: 'Use the cost calculator to find a price that fits you' },
      { id: 'documents', text: 'Gather pay stubs, tax papers, ID and bank statements' },
      { id: 'compare', text: 'Talk to at least two lenders or a mortgage broker', lessonId: 4 },
      { id: 'pre-approval', text: 'Get a mortgage pre-approval in writing', lessonId: 4 },
    ],
  },
  {
    title: 'Find your home',
    items: [
      { id: 'agent', text: 'Choose a licensed real estate agent (optional)' },
      { id: 'needs', text: 'List your must-haves and nice-to-haves' },
      {
        id: 'running-costs',
        text: 'Ask about property taxes, heating and condo fees',
        lessonId: 5,
      },
    ],
  },
  {
    title: 'Make an offer',
    items: [
      { id: 'conditions', text: 'Include conditions for financing and a home inspection' },
      { id: 'inspection', text: 'Book a home inspection' },
      { id: 'lawyer', text: 'Hire a real estate lawyer', lessonId: 6 },
      { id: 'insurance', text: 'Get home insurance quotes', lessonId: 7 },
    ],
  },
  {
    title: 'Closing day and after',
    items: [
      { id: 'final-mortgage', text: 'Sign your final mortgage papers' },
      {
        id: 'closing-cash',
        text: 'Have closing cash ready (lawyer, title fees, adjustments)',
        lessonId: 3,
      },
      { id: 'utilities', text: 'Set up power, energy, water and internet in your name' },
      { id: 'maintenance', text: 'Start a home maintenance plan and emergency fund', lessonId: 8 },
    ],
  },
];

export const checklistCount = checklist.reduce((n, s) => n + s.items.length, 0);
