/**
 * In-depth lesson slides, quizzes and video summaries (Freida's request, 17 Dec 2026).
 * Lessons 1 to 3 first, as a sample. Lessons without an entry here still show
 * their older, shorter text as slides.
 *
 * Every fact here is one already checked for the lesson (see docs/lesson-sources.md),
 * written in our own words. Examples use round, made-up numbers and say so.
 * Facts checked 17 December 2026.
 */
import type { LessonVideo, Slide } from './lessons';

export const deepLessons: Record<number, { minutes: number; slides: Slide[]; video: LessonVideo }> =
  {
    1: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'A big decision, and there is no wrong answer',
          body: [
            'Buying a home is one of the biggest money decisions most people ever make. For many newcomers it is also a big part of feeling settled in Canada.',
            'But buying is not always the best choice right away. Renting for a while is not “wasting money”. It can give you time to build savings, a credit history and a clear idea of where you want to live.',
            'In this lesson you will look honestly at your own situation, so you can decide if now is the right time for you.',
          ],
        },
        {
          kind: 'content',
          title: 'Five honest questions',
          body: [
            'Answer these for yourself. If you say “not yet” to a few, that is useful to know.',
          ],
          points: [
            'Is my income steady, and do I plan to stay in this area for a few years?',
            'Do I have savings for the down payment AND the extra costs on top of it?',
            'Could I still pay if my costs went up, for example if interest rates rose?',
            'Do I have the time, or the money, to look after repairs?',
            'Am I comfortable paying back a large loan over many years?',
          ],
          tip: {
            title: 'Why “a few years” matters',
            text: 'Buying and selling a home both cost money (legal fees, taxes, moving). If you might move again soon, those costs can be more than what you gain by owning.',
          },
        },
        {
          kind: 'content',
          title: 'What owning gives you, and what it asks of you',
          body: [
            'Each mortgage payment pays back part of your loan. Bit by bit, more of the home becomes yours. The part you own is called your equity.',
            'You can also paint, renovate and make the home your own.',
          ],
          points: [
            'You pay property tax every year.',
            'You pay for home insurance.',
            'You pay for every repair, from a dripping tap to a new roof.',
            'There is no landlord to call when something breaks.',
          ],
        },
        {
          kind: 'quiz',
          question: 'What is “equity”?',
          options: [
            'The interest you pay the bank',
            'The part of your home that you actually own',
            'A fee you pay when you buy a home',
          ],
          answer: 1,
          explain:
            'Equity is the share of the home that is yours. It grows as you pay down your mortgage, and it can also grow if the home’s value goes up.',
        },
        {
          kind: 'content',
          title: 'What renting gives you',
          points: [
            'Lower costs to start: usually a damage deposit, not a down payment.',
            'Fewer surprise bills: the landlord pays for most repairs.',
            'Freedom to move if your job, school or family plans change.',
          ],
          body: [
            'The trade-off: your rent can go up, your lease may not be renewed, and your payments do not build equity.',
          ],
          tip: {
            title: 'Renting while you get ready',
            text: 'Many people rent first, then buy once they have savings and a steady job history. Paying rent and bills on time also helps you build the Canadian credit history lenders look at.',
          },
        },
        {
          kind: 'content',
          title: 'Help for first-time buyers',
          body: ['The Government of Canada has three programs that can help first-time buyers:'],
          points: [
            'First Home Savings Account (FHSA): save up to $8,000 a year, $40,000 in total. Money you put in lowers your income tax, and you pay no tax when you take it out to buy your first home.',
            'Home Buyers’ Plan: take up to $60,000 out of your RRSP to buy a home, and pay it back into your RRSP over 15 years.',
            'Home buyers’ amount: a federal tax credit on up to $10,000, worth up to $1,500, in the year you buy.',
          ],
          tip: {
            title: 'Ask before you open one',
            text: 'Each program has rules about who counts as a first-time buyer and when you can use the money. Your bank or a tax professional can check what fits you.',
          },
        },
        {
          kind: 'quiz',
          question: 'How much can you save in an FHSA in one year?',
          options: ['$5,000', '$8,000', '$40,000'],
          answer: 1,
          explain:
            'You can put in up to $8,000 a year. Over your lifetime the limit is $40,000 in total.',
        },
        {
          kind: 'content',
          title: 'So, is now the right time?',
          body: [
            'Now may be a good time if your income is steady, you have savings for the down payment and closing costs, and you plan to stay put for a while.',
            'It may be better to wait if your job is new or uncertain, your savings would be used up completely, or you are still deciding where to live.',
            'Waiting is a plan too. Use the time to save in an FHSA, build your credit, and keep learning with the next lessons.',
          ],
        },
      ],
      video: {
        keyPoints: [
          'Renting first is not wasting money. It can give you time to get ready.',
          'Ask yourself: steady income, savings, room in your budget, time for repairs, comfort with a big loan.',
          'Owning builds equity, but you pay property tax, insurance and every repair.',
          'FHSA: save up to $8,000 a year, $40,000 in total, with tax benefits.',
          'Home Buyers’ Plan: borrow up to $60,000 from your RRSP and repay it over 15 years.',
        ],
        script:
          'Hi, and welcome to Homlume. Should you buy a home now, or wait? There is no wrong answer. Renting first is not wasting money: it can give you time to save, build your credit and choose where you want to live. Start with five honest questions. Is your income steady? Do you have savings for the down payment and the costs on top? Could you still pay if interest rates went up? Do you have time or money for repairs? And are you comfortable with a big loan? Owning lets you build equity, the part of the home you own, but you also pay property tax, insurance and every repair. Renting costs less to start and is easier to leave, but rent can go up. If you are a first-time buyer, look at the First Home Savings Account, where you can save up to eight thousand dollars a year, and the Home Buyers’ Plan, which lets you use up to sixty thousand dollars from your RRSP. Whatever you decide, waiting with a plan is still a plan. See you in the next lesson.',
      },
    },

    2: {
      minutes: 10,
      slides: [
        {
          kind: 'content',
          title: 'More than the mortgage',
          body: [
            'When people dream about a home, they usually think about one number: the mortgage payment.',
            'But a home comes with other bills, every month and every year. If you add them all up before you buy, you can choose a price you can really live with, not just one the bank will lend you.',
          ],
        },
        {
          kind: 'content',
          title: 'Bills that come every month or year',
          points: [
            'Mortgage payment (plus mortgage loan insurance, if your down payment is under 20%)',
            'Property tax to your city or town',
            'Home insurance',
            'Heat, electricity, water and sewer',
            'Phone and internet',
            'Condo fees, if you buy a condo',
            'Repairs and upkeep',
          ],
          tip: {
            title: 'Renters already pay some of these',
            text: 'When you rent, heat or water may be part of your rent. When you own, every one of these bills is yours.',
          },
        },
        {
          kind: 'content',
          title: 'Bills that come now and then',
          points: [
            'Snow removal and yard care',
            'New appliances or furniture',
            'Big repairs, like a new roof or furnace',
          ],
          body: [
            'These do not come every month, so they are easy to forget. That is why homeowners put a little money aside every month for them.',
          ],
          tip: {
            title: 'The 1% to 3% guide',
            text: 'A common guide is to save 1% to 3% of your home’s value each year for repairs and upkeep.',
          },
        },
        {
          kind: 'quiz',
          question:
            'Using the 1% to 3% guide, how much should you save each year for upkeep on a $300,000 home?',
          options: ['$300 to $900', '$3,000 to $9,000', '$30,000 to $90,000'],
          answer: 1,
          explain: '1% of $300,000 is $3,000 and 3% is $9,000. That is about $250 to $750 a month.',
        },
        {
          kind: 'content',
          title: 'How lenders look at your budget',
          body: ['Lenders use two simple checks, based on your household income before tax.'],
          points: [
            'Housing costs: your mortgage payment, property tax, heat, and half of any condo fees. These should usually stay under about 39% of your income.',
            'All your debts: housing costs plus car loans, credit cards and other loans. These should usually stay under about 44% of your income.',
          ],
          tip: {
            title: 'The bank’s limit is not your goal',
            text: 'Lenders don’t count food, childcare, phones, savings or sending money home. Leave room in your budget for the life you actually live.',
          },
        },
        {
          kind: 'content',
          title: 'An example month',
          example: {
            title: 'A made-up example for a $300,000 home',
            lines: [
              'Mortgage payment: $1,700',
              'Property tax ($3,600 a year): $300',
              'Home insurance: $120',
              'Heat, power and water: $300',
              'Internet and phone: $120',
              'Saving for repairs (2% a year): $500',
              'Total: about $3,040 a month',
            ],
          },
          body: [
            'The mortgage is only a little over half of the total. Your real numbers will be different: try them in the cost calculator in Tools.',
          ],
        },
        {
          kind: 'quiz',
          question:
            'Which of these do lenders count in your housing costs when they check the 39% guide?',
          options: ['Your groceries', 'Your property tax', 'Your phone bill'],
          answer: 1,
          explain:
            'Lenders count the mortgage payment, property tax, heat and half of any condo fees. Groceries and phone bills are part of your own budget, so plan for them yourself.',
        },
        {
          kind: 'content',
          title: 'What to do next',
          points: [
            'Write down what you spend in a normal month today.',
            'Add the owning costs from this lesson on top.',
            'Try a few home prices in the cost calculator.',
            'Pick a monthly amount that still leaves room to save.',
          ],
        },
      ],
      video: {
        keyPoints: [
          'A home has many bills besides the mortgage: tax, insurance, utilities, repairs.',
          'Save 1% to 3% of the home’s value each year for upkeep.',
          'Lenders check housing costs under about 39%, and all debts under about 44%, of your income before tax.',
          'The bank’s limit is not your goal: leave room for the life you live.',
        ],
        script:
          'Welcome back. When you buy a home, the mortgage is only part of the story. Every month or year you will also pay property tax, home insurance, heat, power and water, internet, maybe condo fees, and repairs. Some costs come now and then, like snow removal, a new fridge or a new roof. A simple guide is to save one to three percent of your home’s value each year for upkeep. On a three hundred thousand dollar home, that is about two hundred and fifty to seven hundred and fifty dollars a month. Lenders check two things: your housing costs should usually stay under about thirty-nine percent of your income before tax, and all your debts together under about forty-four percent. But lenders don’t count groceries, childcare or savings. So add up your real month, try a few prices in the cost calculator, and choose a payment that still lets you live well. See you in the next lesson.',
      },
    },

    3: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'The money you need on closing day',
          body: [
            '“Closing day” is the day the home becomes yours. The money moves, the keys change hands, and the home is registered in your name.',
            'On that day you need more than your down payment. There are fees for the legal work and for registering the home. These are called closing costs, and they usually have to come from your savings.',
          ],
        },
        {
          kind: 'content',
          title: 'Common closing costs',
          points: [
            'Lawyer’s fees and their costs (called disbursements)',
            'Land title registration: putting the home in your name',
            'Mortgage registration',
            'Home inspection (before you buy)',
            'Appraisal, if your lender asks for one',
            'Property tax and utility adjustments',
            'Home insurance, which lenders usually require from day one',
          ],
        },
        {
          kind: 'content',
          title: 'How much to plan for',
          body: [
            'CMHC suggests planning for closing costs of about 1.5% to 4% of the home’s price.',
          ],
          example: {
            title: 'For a $300,000 home',
            lines: ['1.5% = $4,500', '4% = $12,000', 'So plan for roughly $4,500 to $12,000.'],
          },
          tip: {
            title: 'On top of the down payment',
            text: 'This money is extra. If you put every dollar of savings into the down payment, you may not have enough for closing day.',
          },
        },
        {
          kind: 'quiz',
          question:
            'Using CMHC’s guide, what should you plan for closing costs on a $300,000 home?',
          options: ['About $500', 'About $4,500 to $12,000', 'About $30,000'],
          answer: 1,
          explain: '1.5% to 4% of $300,000 is $4,500 to $12,000.',
        },
        {
          kind: 'content',
          title: 'In Saskatchewan: the land title fee',
          body: [
            'Some provinces charge a land transfer tax. Saskatchewan does not. Instead, Information Services Corporation (ISC), which runs the land titles office, charges a fee to put the title in your name.',
          ],
          example: {
            title: 'Example: a $300,000 home in Saskatchewan',
            lines: [
              'Title fee: 0.4% of the value = $1,200',
              'Mortgage registration: from $180 for a mortgage under $250,000 (more for bigger mortgages)',
            ],
          },
          tip: {
            title: 'Mortgage insurance tax',
            text: 'If your down payment is under 20%, you pay mortgage loan insurance. In Saskatchewan there is 6% sales tax on that insurance, and it must be paid in cash at closing. It cannot be added to your mortgage.',
          },
        },
        {
          kind: 'content',
          title: 'What are “adjustments”?',
          body: [
            'Adjustments settle up small bills between you and the seller, so each of you pays only for the days you own the home.',
          ],
          example: {
            title: 'A made-up example',
            lines: [
              'The seller already paid this year’s property tax of $3,650.',
              'You take over the home with 100 days left in the year.',
              'You pay the seller back for those 100 days: about $1,000.',
            ],
          },
        },
        {
          kind: 'quiz',
          question:
            'In Saskatchewan, can the sales tax on mortgage insurance be added to your mortgage?',
          options: ['Yes, always', 'No, it is paid in cash at closing', 'Only for new homes'],
          answer: 1,
          explain:
            'The 6% sales tax on mortgage loan insurance must be paid at closing. Your lawyer will include it in the money you need on closing day.',
        },
        {
          kind: 'content',
          title: 'Getting ready for closing day',
          points: [
            'Ask your lawyer early for an estimate of all closing costs.',
            'Keep that money in your bank account, ready to move.',
            'Get home insurance in place before closing day.',
            'Book your home inspection before your offer becomes final.',
          ],
          tip: {
            title: 'Your lawyer helps',
            text: 'Your lawyer will send you a “statement of adjustments” before closing day. It shows exactly how much money you need to bring.',
          },
        },
      ],
      video: {
        keyPoints: [
          'Closing costs are extra money you need on top of the down payment.',
          'Plan for about 1.5% to 4% of the price: $4,500 to $12,000 on a $300,000 home.',
          'Saskatchewan has no land transfer tax, but the ISC title fee is 0.4% of the value.',
          'With under 20% down in Saskatchewan, the 6% tax on mortgage insurance is paid in cash at closing.',
          'Adjustments settle up property tax and bills with the seller.',
        ],
        script:
          'Welcome back. Closing day is when the home becomes yours, and you need more than your down payment. Closing costs include your lawyer’s fees, registering the title and the mortgage, a home inspection, sometimes an appraisal, home insurance and adjustments. CMHC suggests planning for about one and a half to four percent of the price. On a three hundred thousand dollar home, that is about four thousand five hundred to twelve thousand dollars. In Saskatchewan there is no land transfer tax, but the land titles office, ISC, charges a fee of point four percent of the home’s value, twelve hundred dollars on that same home, plus a fee to register your mortgage. If your down payment is under twenty percent, there is also six percent sales tax on your mortgage insurance, paid in cash at closing. Adjustments settle up bills with the seller, so you each pay only for your own days. Ask your lawyer for an estimate early, and keep that money ready. See you in the next lesson.',
      },
    },
  };
