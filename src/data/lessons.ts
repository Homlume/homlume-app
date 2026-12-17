/**
 * The v1 learning path: 8 short lessons in plain language.
 *
 * Every fact was checked against an official source on 17 December 2026 and
 * the source is listed under each lesson. The text is written in our own
 * words (not copied). Numbers change: re-check the sources before launch and
 * at least once a year. See docs/lesson-sources.md for the fact-check notes.
 */

import { deepLessons } from './lesson-slides';

export type LessonSection =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'tip'; title: string; text: string };

export type Source = { title: string; url: string };

/** One screen of a lesson. Lessons move one slide at a time with Next and Back. */
export type Slide =
  | {
      kind: 'content';
      title: string;
      /** Short paragraphs */
      body?: string[];
      /** A short list */
      points?: string[];
      /** Short paragraphs shown after the list and example */
      after?: string[];
      /** A worked example with real-looking numbers */
      example?: { title: string; lines: string[] };
      /** A yellow "good to know" box */
      tip?: { title: string; text: string };
    }
  | {
      kind: 'quiz';
      question: string;
      options: string[];
      /** Index of the right option in `options` */
      answer: number;
      /** Shown after the person answers, right or wrong */
      explain: string;
    };

/** The last page of each lesson: a short video that sums it all up. */
export type LessonVideo = {
  /** Link to the finished video (mp4). Leave empty until the video is made. */
  url?: string;
  /** What the video says, in short. Shown as "In short" under the video. */
  keyPoints: string[];
  /** Full narration for whoever makes the video (about 60 to 90 seconds). */
  script: string;
};

export type Lesson = {
  id: number;
  title: string;
  /** Longer title used at the top of the lesson page */
  headline: string;
  /** Title used on the Home "Next step" card, if different */
  nextTitle?: string;
  /** Short description used on the Home "Next step" card */
  summary: string;
  minutes: number;
  /** Older, shorter format. Used to make slides when `slides` is not written yet. */
  sections: LessonSection[];
  /** In-depth slides with quizzes (5 to 8 slides). */
  slides?: Slide[];
  video?: LessonVideo;
  sources: Source[];
};

export const PATH_TITLE = 'What owning a home really involves';
export const FACTS_CHECKED_ON = '17 December 2026';
export const NOT_ADVICE =
  'General information only, not financial, legal or tax advice. Rules and amounts change. Ask a licensed professional about your situation.';

const src = {
  cmhcReady: {
    title: 'CMHC: Decide if homeownership is right for you',
    url: 'https://www.cmhc-schl.gc.ca/en/co/buho/step-by-step/1-decide-if-homeownership-right-for-you.cfm',
  },
  cmhcRequirements: {
    title: 'CMHC: General requirements for homeowner mortgage loan insurance',
    url: 'https://cmhc-schl.gc.ca/en/buying/mortgage-loan-insurance-for-consumers/what-are-the-general-requirements-to-qualify-for-homeowner-mortgage-loan-insurance',
  },
  cmhcRealCost: {
    title: 'CMHC: How much will my home really cost?',
    url: 'https://www.cmhc-schl.gc.ca/en/finance-and-investing/mortgage-loan-insurance/the-resource/how-much-will-my-home-really-cost',
  },
  fcacBudget: {
    title: 'FCAC (Canada.ca): Planning your housing budget',
    url: 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/planning-housing-budget.html',
  },
  fcacDownPayment: {
    title: 'FCAC (Canada.ca): How much you need for a down payment',
    url: 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html',
  },
  fcacTerms: {
    title: 'FCAC (Canada.ca): Mortgage terms and amortization',
    url: 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-terms-amortization.html',
  },
  fcacInsurance: {
    title: 'FCAC (Canada.ca): Home insurance',
    url: 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html',
  },
  osfiMqr: {
    title: 'OSFI: Minimum qualifying rate for uninsured mortgages',
    url: 'https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages',
  },
  craHbp: {
    title: "Canada Revenue Agency: The Home Buyers' Plan",
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html',
  },
  craFhsa: {
    title: 'Canada Revenue Agency: Make the most of your First Home Savings Account',
    url: 'https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2025/make-most-your-first-home-savings-account.html',
  },
  craHomeBuyersAmount: {
    title: "Canada Revenue Agency: Line 31270, Home buyers' amount",
    url: 'https://www.canada.ca/line-31270',
  },
  iscFees: {
    title: 'Information Services Corporation (Saskatchewan): Land Titles fees',
    url: 'https://www.isc.ca/LandTitles/Pages/LandTitlesFees.aspx',
  },
  lawSocietySk: {
    title: 'Law Society of Saskatchewan: Residential purchases and sales checklist',
    url: 'https://www.lawsociety.sk.ca/wp-content/uploads/ResidentialPurchasesSales.pdf',
  },
  pleaLawyers: {
    title: 'PLEA Saskatchewan: Lawyers in a home purchase',
    url: 'https://plea.org/housing/buying-selling/contract-for-purchase-sale/lawyers',
  },
  cmhcNewOwner: {
    title: 'CMHC: Now that you’re a homeowner',
    url: 'https://cmhc-schl.gc.ca/en/finance-and-investing/mortgage-loan-insurance/the-resource/now-that-youre-homeowner',
  },
  reginaTipps: {
    title: 'City of Regina: Property tax and TIPPS',
    url: 'https://www.regina.ca/home-property/residential-property-tax/property-tax/',
  },
  reginaTax: {
    title: 'City of Regina: How property taxes are calculated',
    url: 'https://www.regina.ca/home-property/residential-property-tax/How-Property-Taxes-are-Calculated/',
  },
} satisfies Record<string, Source>;

const baseLessons: Lesson[] = [
  {
    id: 1,
    title: 'Is owning right for you now?',
    headline: 'Is owning a home right for you right now?',
    summary: 'Five honest questions, and what renting and owning each give you.',
    minutes: 5,
    sections: [
      {
        kind: 'paragraph',
        text: 'Buying a home is one of the biggest money decisions you will make. There is no right answer for everyone. The goal of this lesson is to help you decide if now is a good time for you.',
      },
      {
        kind: 'list',
        title: 'Ask yourself',
        items: [
          'Is my income steady, and do I expect to stay in this area for a few years?',
          'Do I have savings for the down payment and the extra costs on top of it?',
          'Can I keep up with payments if my costs go up, for example if interest rates rise?',
          'Do I have the time, or the budget, to look after repairs and upkeep?',
          'Am I comfortable managing a large loan over many years?',
        ],
      },
      {
        kind: 'list',
        title: 'What owning gives you',
        items: [
          'Each payment slowly builds equity: the part of the home you own.',
          'Freedom to change, renovate or decorate your home.',
          'But: you pay property tax, insurance and every repair yourself.',
        ],
      },
      {
        kind: 'list',
        title: 'What renting gives you',
        items: [
          'Lower costs to start, and less to pay for repairs.',
          'Easier to move if your job or plans change.',
          'But: rent can go up, and your lease may not be renewed.',
        ],
      },
      {
        kind: 'tip',
        title: 'Help with saving',
        text: "First-time buyers can save in a First Home Savings Account (FHSA): up to $8,000 a year, $40,000 in total, with tax benefits. You may also be able to take up to $60,000 out of your RRSP through the Home Buyers' Plan (you pay it back over 15 years), and claim a federal tax credit on up to $10,000 the year you buy.",
      },
    ],
    sources: [src.cmhcReady, src.craFhsa, src.craHbp, src.craHomeBuyersAmount],
  },
  {
    id: 2,
    title: 'The real costs of owning',
    headline: 'The real costs of owning: more than the mortgage',
    summary: 'The monthly bills that come with a home, and how to plan for them.',
    minutes: 7,
    sections: [
      {
        kind: 'paragraph',
        text: 'Many people only think about the mortgage payment. Owning a home comes with other bills every month and every year. Adding them up before you buy helps you pick a price you can really afford.',
      },
      {
        kind: 'list',
        title: 'Costs that come every month or year',
        items: [
          'Mortgage payments (and mortgage loan insurance, if you need it)',
          'Property taxes',
          'Home insurance',
          'Heat, electricity, water and sewer',
          'Phone and internet',
          'Condo fees, if you buy a condo',
          'Repairs and upkeep',
        ],
      },
      {
        kind: 'list',
        title: 'Costs that come now and then',
        items: [
          'Snow removal and yard care',
          'New appliances or furniture',
          'Bigger repairs, like a roof or furnace',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Lenders also look at these costs. Housing costs (mortgage, property tax, heat and half of any condo fees) are usually expected to stay under about 39% of your household income before tax. All your debts together, including car loans and credit cards, are usually expected to stay under about 44%.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'A common guide is to set aside 1% to 3% of your home’s value each year for repairs and upkeep. For a $300,000 home, that is $3,000 to $9,000 a year, or about $250 to $750 a month.',
      },
    ],
    sources: [src.fcacBudget, src.cmhcRequirements],
  },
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
        text: 'The down payment is not the only cost of buying a home. On closing day you also pay for legal work, registering the home in your name, and a few other items. Plan to pay these from your savings, on top of your down payment.',
      },
      {
        kind: 'list',
        title: 'Common closing costs',
        items: [
          'Lawyer’s fees and disbursements',
          'Land title registration fee',
          'Home inspection (before you buy)',
          'Appraisal, if your lender asks for one',
          'Property tax and utility adjustments',
          'Home insurance (lenders usually require it)',
        ],
      },
      {
        kind: 'paragraph',
        text: 'In Saskatchewan there is no separate land transfer tax. Instead, the land titles office (ISC) charges a fee to put the title in your name: 0.4% of the home’s value. On a $300,000 home that is $1,200. Registering your mortgage costs extra, from $180 for a mortgage under $250,000.',
      },
      {
        kind: 'paragraph',
        text: 'Adjustments are small amounts that settle up with the seller. If the seller already paid this year’s property tax, you pay them back for the days after you move in.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'CMHC suggests planning for closing costs of about 1.5% to 4% of the price of the home. For a $300,000 home, that is roughly $4,500 to $12,000.',
      },
    ],
    sources: [src.cmhcRequirements, src.cmhcRealCost, src.iscFees],
  },
  {
    id: 4,
    title: 'How mortgages work',
    headline: 'How mortgages work, in plain language',
    summary: 'Down payment, term, amortization and how lenders test you.',
    minutes: 8,
    sections: [
      {
        kind: 'paragraph',
        text: 'A mortgage is a loan to buy a home. The home is the guarantee: if you stop paying, the lender can take it. You pay the loan back with interest, usually every month or every two weeks.',
      },
      {
        kind: 'list',
        title: 'Minimum down payment',
        items: [
          'Home price $500,000 or less: at least 5%',
          '$500,000 to $1.5 million: 5% of the first $500,000, plus 10% of the rest',
          '$1.5 million or more: at least 20%',
        ],
      },
      {
        kind: 'paragraph',
        text: 'If you put down less than 20%, you usually need mortgage loan insurance. It protects the lender, not you. It costs 0.6% to 4.5% of the loan, and the smaller your down payment, the higher the cost. It is often added to the mortgage.',
      },
      {
        kind: 'list',
        title: 'Two words to know',
        items: [
          'Term: how long your current contract and interest rate last, often 5 years or less. When it ends, you renew.',
          'Amortization: the total time to pay off the whole loan. With less than 20% down it is up to 25 years, or 30 years for first-time buyers or new homes.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Lenders test whether you could still pay if rates went up. They check you can afford payments at your rate plus 2%, or at 5.25%, whichever is higher. This is often called the stress test.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'A longer amortization means smaller payments, but you pay more interest in total. Ask lenders to show you both numbers.',
      },
    ],
    sources: [src.fcacDownPayment, src.fcacTerms, src.osfiMqr],
  },
  {
    id: 5,
    title: 'Property taxes and utilities',
    headline: 'Property taxes and utilities: the bills that come with the home',
    summary: 'How property tax is worked out in Regina, and other bills to plan for.',
    minutes: 5,
    sections: [
      {
        kind: 'paragraph',
        text: 'Every homeowner pays property tax to their city or town. It pays for things like roads, parks, libraries and schools. The amount depends on what your home is assessed to be worth, and on the tax rates your city and the province set each year.',
      },
      {
        kind: 'list',
        title: 'How it works in Regina',
        items: [
          'Your home gets an assessed value.',
          'For houses, tax is charged on 80% of that value.',
          'City, library and school tax rates are applied to it.',
          'The bill comes in May and is due June 30. You can sign up to pay monthly instead (the city’s TIPPS plan).',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Some lenders collect property tax with your mortgage payment and pay the city for you. Others leave it to you. Ask which one yours does.',
      },
      {
        kind: 'list',
        title: 'Utilities to set up in your name',
        items: ['Electricity', 'Natural gas or heating', 'Water and sewer', 'Internet and phone'],
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'Before you buy, ask the seller or your agent for last year’s property tax and utility bills. Regina also has an online tax estimate calculator.',
      },
    ],
    sources: [src.reginaTax, src.reginaTipps, src.fcacBudget],
  },
  {
    id: 6,
    title: 'Legal steps and your lawyer',
    headline: 'Legal steps and your lawyer',
    summary: 'What your lawyer does, from your offer to getting the keys.',
    minutes: 6,
    sections: [
      {
        kind: 'paragraph',
        text: 'In Saskatchewan, a lawyer handles the legal side of buying a home. It is a good idea to choose one before you sign an offer, so you can ask questions early.',
      },
      {
        kind: 'list',
        title: 'The main steps',
        items: [
          'You make an offer. It often has conditions, like a home inspection or getting your mortgage approved.',
          'Once the conditions are met, the deal becomes firm.',
          'Your lawyer checks the title: who owns the home, and whether any debts are registered against it.',
          'Your lawyer prepares the papers, works with your lender, and tells you exactly how much money you need to bring.',
          'On closing day, the money is exchanged, the title is registered in your name, and you get the keys.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Your lawyer also prepares a statement of adjustments. It shows how costs like property tax and utilities are split between you and the seller.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'Your home insurance must be in place before closing day. Your lender will ask for proof, and will be named on the policy.',
      },
    ],
    sources: [src.lawSocietySk, src.pleaLawyers],
  },
  {
    id: 7,
    title: 'Home insurance',
    headline: 'Home insurance: what it covers and what it doesn’t',
    summary: 'The four parts of a policy, and what is often left out.',
    minutes: 5,
    sections: [
      {
        kind: 'paragraph',
        text: 'Home insurance helps pay for damage or loss, so one bad day does not ruin your finances. If you have a mortgage, your lender will want your home insured.',
      },
      {
        kind: 'list',
        title: 'What a policy usually covers',
        items: [
          'The building itself',
          'Your belongings, including theft',
          'Liability: if someone is hurt on your property, or you damage someone else’s things',
          'Extra living costs, like a hotel, if you cannot live at home for a while',
        ],
      },
      {
        kind: 'list',
        title: 'Often not covered unless you add it',
        items: [
          'Floods and earthquakes',
          'Damage from poor upkeep, like pipes that freeze while you are away',
          'A business you run from home',
        ],
      },
      {
        kind: 'paragraph',
        text: 'The deductible is the part of a claim you pay yourself. A higher deductible usually means a lower price, but more to pay if something happens.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'Get quotes from more than one insurer, and keep a list or photos of your belongings with receipts. It makes a claim much easier.',
      },
    ],
    sources: [src.fcacInsurance, src.lawSocietySk],
  },
  {
    id: 8,
    title: 'Maintenance and repairs',
    headline: 'Maintenance and repairs: looking after your home',
    summary: 'What to plan for each season, and how to budget for it.',
    minutes: 6,
    sections: [
      {
        kind: 'paragraph',
        text: 'As a homeowner, there is no landlord to call. Small jobs done on time help you avoid big, expensive repairs later.',
      },
      {
        kind: 'list',
        title: 'Simple habits',
        items: [
          'Spring: check the roof, eavestroughs and the ground slope away from the house.',
          'Summer: look for cracks, and check windows and doors.',
          'Fall: clean eavestroughs, and service your furnace before winter.',
          'Winter: clear snow, and keep the home heated so pipes do not freeze.',
          'All year: change furnace filters and test smoke and carbon monoxide alarms.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Some parts of a home wear out and need replacing, like the roof, furnace, water heater and appliances. Ask the home inspector how old these are before you buy.',
      },
      {
        kind: 'tip',
        title: 'Good to know',
        text: 'Plan to save 1% to 3% of your home’s value each year for upkeep. CMHC also suggests keeping at least three months of mortgage payments saved for emergencies.',
      },
    ],
    sources: [src.fcacBudget, src.cmhcNewOwner, src.fcacInsurance],
  },
];

/** The path, with the in-depth slides (src/data/lesson-slides.ts) added where written. */
export const lessons: Lesson[] = baseLessons.map((l) => {
  const deep = deepLessons[l.id];
  return deep ? { ...l, minutes: deep.minutes, slides: deep.slides, video: deep.video } : l;
});

export function getLesson(id: number) {
  return lessons.find((l) => l.id === id);
}

/** The slides for a lesson: the in-depth ones, or one slide per old section. */
export function slidesFor(lesson: Lesson): Slide[] {
  if (lesson.slides?.length) return lesson.slides;
  return lesson.sections.map((sec, i): Slide => {
    if (sec.kind === 'paragraph') {
      return {
        kind: 'content',
        title: i === 0 ? lesson.headline : 'Keep in mind',
        body: [sec.text],
      };
    }
    if (sec.kind === 'list') return { kind: 'content', title: sec.title, points: sec.items };
    return { kind: 'content', title: sec.title, tip: { title: sec.title, text: sec.text } };
  });
}
