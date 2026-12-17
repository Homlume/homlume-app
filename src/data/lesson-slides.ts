/**
 * In-depth lesson slides, quizzes and video summaries (Freida's request, 17 Dec 2026).
 * All 8 lessons. A lesson without an entry here would show its older, shorter text as slides.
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
          after: [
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
          after: [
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
          after: [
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
    4: {
      minutes: 11,
      slides: [
        {
          kind: 'content',
          title: 'What is a mortgage?',
          body: [
            'A mortgage is a loan to buy a home. The home itself is the guarantee: if you stop paying, the lender can take the home back.',
            'You pay the loan back a little at a time, usually every month or every two weeks. Each payment has two parts: some pays back the loan, and some pays interest, the lender’s charge for lending you the money.',
          ],
          tip: {
            title: 'At the start, most of it is interest',
            text: 'In the first years, a big part of each payment is interest. Over time, more and more goes to paying back the loan itself.',
          },
        },
        {
          kind: 'content',
          title: 'How much you must put down',
          body: [
            'The down payment is the part of the price you pay yourself. In Canada the minimum is:',
          ],
          points: [
            'Home price $500,000 or less: 5% of the price',
            '$500,000 to $1.5 million: 5% of the first $500,000, plus 10% of the rest',
            '$1.5 million or more: 20%',
          ],
          example: {
            title: 'Examples',
            lines: [
              '$300,000 home: at least $15,000 (5%)',
              '$600,000 home: $25,000 + $10,000 = at least $35,000',
            ],
          },
        },
        {
          kind: 'content',
          title: 'Mortgage loan insurance',
          body: [
            'If you put down less than 20%, you usually need mortgage loan insurance. It protects the lender if you can’t pay. It does not protect you.',
            'It costs a share of your loan, and the smaller your down payment, the higher the share. It is usually added to your mortgage, so you pay it off over time with interest.',
          ],
          example: {
            title: 'Most common rates (CMHC)',
            lines: [
              '5% to 9.99% down: 4.00% of the loan',
              '10% to 14.99% down: 3.10%',
              '15% to 19.99% down: 2.80%',
              '20% or more down: no insurance needed',
            ],
          },
        },
        {
          kind: 'quiz',
          question: 'Who does mortgage loan insurance protect?',
          options: ['You, the buyer', 'The lender', 'The seller'],
          answer: 1,
          explain:
            'It protects the lender if the loan isn’t paid back. You pay for it, but it doesn’t cover you. For that, people look at other kinds of insurance.',
        },
        {
          kind: 'content',
          title: 'Two words that confuse everyone',
          points: [
            'Amortization: the total time to pay off the whole loan, for example 25 years.',
            'Term: how long your current contract and interest rate last, often 5 years or less. When the term ends, you renew, maybe at a different rate.',
          ],
          after: [
            'So a 25-year mortgage is usually made of several shorter terms, one after another.',
            'With less than 20% down, the longest amortization is 25 years, or 30 years for first-time buyers and new homes.',
          ],
        },
        {
          kind: 'content',
          title: 'Longer is cheaper each month, but costs more',
          example: {
            title: 'A made-up example: $300,000 at 5%',
            lines: [
              '25 years: about $1,745 a month, about $223,000 interest in total',
              '30 years: about $1,601 a month, about $276,000 interest in total',
            ],
          },
          after: [
            'Thirty years saves about $144 a month, but costs about $53,000 more in interest. Try your own numbers in the mortgage calculator.',
          ],
          tip: {
            title: 'Fixed or variable?',
            text: 'A fixed rate stays the same for your whole term. A variable rate can go up or down with the market. Ask lenders to explain both before you choose.',
          },
        },
        {
          kind: 'quiz',
          question: 'What is the “term” of a mortgage?',
          options: [
            'The total time to pay off the whole loan',
            'How long your current contract and rate last',
            'The day you get the keys',
          ],
          answer: 1,
          explain:
            'The term is your current contract, often 5 years or less. The total time to pay off the loan is the amortization.',
        },
        {
          kind: 'content',
          title: 'The stress test',
          body: [
            'Lenders check that you could still pay if rates went up. They test you at the higher of two rates: your rate plus 2%, or 5.25%.',
          ],
          example: {
            title: 'A made-up example',
            lines: [
              'Your rate: 5%, so you are tested at 7%',
              '$300,000 over 25 years at 7%: about $2,101 a month',
              'You must qualify at that payment, even though you’d pay about $1,745',
            ],
          },
          tip: {
            title: 'Get pre-approved',
            text: 'A pre-approval tells you how much a lender may lend you, and can hold a rate for a while. Talk to more than one lender or a mortgage broker.',
          },
        },
      ],
      video: {
        keyPoints: [
          'A mortgage is a loan where the home is the guarantee.',
          'Minimum down payment: 5% up to $500,000, 10% on the part above, 20% at $1.5 million or more.',
          'Under 20% down, you pay mortgage loan insurance. It protects the lender.',
          'Amortization is the whole loan; the term is your current contract.',
          'Lenders stress test you at your rate + 2%, or 5.25%, whichever is higher.',
        ],
        script:
          'Welcome back. A mortgage is a loan to buy a home, and the home is the guarantee. Each payment pays some interest and pays back some of the loan. In Canada, the minimum down payment is five percent on a home up to five hundred thousand dollars, ten percent on the part above that, and twenty percent if the home costs one and a half million or more. Put down less than twenty percent, and you pay mortgage loan insurance. It protects the lender, not you, and it usually costs between about three and four percent of the loan. Two words to know: amortization is the total time to pay off the loan, like twenty-five years. The term is your current contract, often five years, and then you renew. A longer amortization means smaller payments, but much more interest. Finally, lenders stress test you at your rate plus two percent, or five point two five percent, whichever is higher. Get pre-approved, and talk to more than one lender. See you in the next lesson.',
      },
    },

    5: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'Bills that come with the home',
          body: [
            'When you own a home, two kinds of bills come with it: property tax to your city or town, and utilities like power, heat and water.',
            'Renters often don’t see these bills because they are part of the rent. As an owner, they are yours.',
          ],
        },
        {
          kind: 'content',
          title: 'What property tax pays for',
          body: [
            'Every homeowner pays property tax. It pays for things you use every day: roads, snow clearing, parks, libraries, police and fire services, and schools.',
            'The amount depends on what your home is assessed to be worth, and on the tax rates your city, library and school boards set each year.',
          ],
        },
        {
          kind: 'content',
          title: 'How it is worked out in Regina',
          points: [
            'Your home gets an assessed value from the city.',
            'For homes, tax is charged on 80% of that value.',
            'The city, library and school tax rates are applied to that amount.',
            'The result is your yearly property tax.',
          ],
          tip: {
            title: 'Assessed value is not the price',
            text: 'The assessed value is the value the city uses for tax. It may be different from what you pay for the home.',
          },
        },
        {
          kind: 'quiz',
          question:
            'In Regina, property tax on a house is charged on what share of its assessed value?',
          options: ['50%', '80%', '100%'],
          answer: 1,
          explain:
            'For homes, Regina charges tax on 80% of the assessed value. Then the city, library and school rates are applied.',
        },
        {
          kind: 'content',
          title: 'When and how you pay',
          points: [
            'Regina sends the property tax bill in May. It is due June 30.',
            'Or you can sign up for TIPPS, the city’s plan to pay in equal monthly amounts.',
            'Some lenders collect property tax with your mortgage payment and pay the city for you. Others leave it to you.',
          ],
          tip: {
            title: 'Ask your lender',
            text: 'Ask early whether your lender will pay the tax for you. If not, put money aside every month, or join TIPPS, so June isn’t a shock.',
          },
        },
        {
          kind: 'content',
          title: 'Utilities to set up in your name',
          points: [
            'Electricity',
            'Natural gas or other heating',
            'Water and sewer (from the city)',
            'Internet and phone',
          ],
          after: [
            'Call each provider a few weeks before closing day, so everything is on in your name when you get the keys.',
          ],
          tip: {
            title: 'Winter matters',
            text: 'Heating costs are much higher in a prairie winter. Ask the seller for a full year of bills, not just summer months.',
          },
        },
        {
          kind: 'quiz',
          question: 'What is a smart thing to ask for before you buy a home?',
          options: [
            'The seller’s bank statements',
            'Last year’s property tax and utility bills',
            'The seller’s income',
          ],
          answer: 1,
          explain:
            'Last year’s property tax and utility bills show what owning this home really costs. Regina also has an online property tax estimate tool.',
        },
        {
          kind: 'content',
          title: 'Putting it in your budget',
          body: [
            'Add property tax and utilities to your monthly budget, along with the mortgage, insurance and money for repairs.',
          ],
          example: {
            title: 'A made-up example',
            lines: [
              'Property tax $3,600 a year = $300 a month',
              'Heat, power and water: about $300 a month',
              'Internet and phone: about $120 a month',
              'Together: about $720 a month, on top of the mortgage',
            ],
          },
        },
      ],
      video: {
        keyPoints: [
          'Property tax pays for roads, parks, libraries, schools and more.',
          'In Regina, tax on a home is charged on 80% of its assessed value.',
          'The bill comes in May and is due June 30, or pay monthly with TIPPS.',
          'Set up power, heat, water and internet in your name before closing.',
          'Ask for last year’s tax and utility bills before you buy.',
        ],
        script:
          'Welcome back. When you own a home, you pay property tax and utilities. Property tax pays for roads, snow clearing, parks, libraries and schools. In Regina, the city gives your home an assessed value, tax is charged on eighty percent of it, and the city, library and school rates are applied. The bill comes in May and is due June thirtieth, or you can join TIPPS and pay monthly. Some lenders pay the tax for you as part of your mortgage payment, so ask yours. Then there are utilities: electricity, heating, water and sewer, internet and phone. Set them up in your name before closing day. And remember that prairie winters make heating costs much higher. Before you buy, ask for last year’s property tax and utility bills, so you know the real cost of the home. See you in the next lesson.',
      },
    },

    6: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'Why you need a lawyer',
          body: [
            'In Saskatchewan, a lawyer handles the legal side of buying a home. They make sure the home is really the seller’s to sell, that your money goes to the right place, and that the home ends up in your name.',
            'Choose your lawyer before you sign an offer. That way you can ask questions early, before anything is final.',
          ],
        },
        {
          kind: 'content',
          title: 'Step 1: the offer and its conditions',
          body: [
            'When you find a home, you make a written offer. It usually includes conditions: things that must happen before the deal is final.',
          ],
          points: [
            'Financing: you get your mortgage approved.',
            'Inspection: a home inspector checks the home and you are happy with the report.',
          ],
          tip: {
            title: 'Conditions protect you',
            text: 'If a condition isn’t met, you can usually walk away. Once you remove the conditions, the deal is firm and much harder to get out of.',
          },
        },
        {
          kind: 'quiz',
          question: 'What happens when all the conditions in your offer are met or removed?',
          options: [
            'You get the keys right away',
            'The deal becomes firm',
            'The seller can still change the price',
          ],
          answer: 1,
          explain:
            'Once the conditions are met or removed, the deal is firm. Closing day, when you get the keys, comes later.',
        },
        {
          kind: 'content',
          title: 'Step 2: your lawyer checks the title',
          body: [
            'The title is the official record of who owns the land and home. Your lawyer checks it to make sure:',
          ],
          points: [
            'The seller really owns the home.',
            'There are no debts or claims registered against it that should be cleared first.',
          ],
        },
        {
          kind: 'content',
          title: 'Step 3: papers and money',
          points: [
            'Your lawyer prepares the legal papers and works with your lender.',
            'They prepare a statement of adjustments: how costs like property tax and utilities are split with the seller.',
            'They tell you exactly how much money to bring for closing.',
          ],
          tip: {
            title: 'Home insurance first',
            text: 'Your home insurance must be in place before closing day. Your lender will ask for proof and will be named on the policy.',
          },
        },
        {
          kind: 'quiz',
          question: 'What must be in place before closing day?',
          options: ['Home insurance', 'New furniture', 'Your property tax for next year'],
          answer: 0,
          explain:
            'Lenders need proof of home insurance before they release the mortgage money. Set it up a few weeks before closing.',
        },
        {
          kind: 'content',
          title: 'Step 4: closing day',
          points: [
            'The money moves from you and your lender to the seller.',
            'The title is registered in your name.',
            'You get the keys. The home is yours.',
          ],
          after: [
            'Your lawyer will send you the final papers afterwards. Keep them somewhere safe.',
          ],
        },
        {
          kind: 'content',
          title: 'Questions to ask your lawyer',
          points: [
            'What are your fees, and what costs (disbursements) will be added?',
            'How much money will I need on closing day, in total?',
            'When do you need my down payment, and how should I send it?',
            'Can you explain anything in my offer before I sign it?',
          ],
        },
      ],
      video: {
        keyPoints: [
          'In Saskatchewan, a lawyer handles the legal side of buying a home.',
          'Your offer usually has conditions, like financing and inspection.',
          'Once conditions are met or removed, the deal is firm.',
          'Your lawyer checks the title, prepares papers and the statement of adjustments.',
          'Home insurance must be in place before closing day.',
        ],
        script:
          'Welcome back. In Saskatchewan, a lawyer handles the legal side of buying a home, so choose one before you sign an offer. First, you make an offer, usually with conditions, like getting your mortgage approved and a home inspection. If a condition isn’t met, you can usually walk away. Once the conditions are met or removed, the deal is firm. Next, your lawyer checks the title, to make sure the seller really owns the home and there are no debts registered against it. Then your lawyer prepares the papers, works with your lender, and prepares a statement of adjustments, which splits costs like property tax with the seller. Make sure your home insurance is in place before closing day: your lender will ask for proof. On closing day, the money moves, the title is registered in your name, and you get the keys. See you in the next lesson.',
      },
    },

    7: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'Why home insurance matters',
          body: [
            'A fire, a break-in or a burst pipe can cost tens of thousands of dollars. Home insurance helps pay for damage or loss, so one bad day doesn’t ruin your finances.',
            'If you have a mortgage, your lender will want your home insured, and will be named on your policy.',
          ],
        },
        {
          kind: 'content',
          title: 'The four parts of a policy',
          points: [
            'The building: the home itself.',
            'Your belongings: furniture, clothes, electronics, including theft.',
            'Liability: if someone is hurt on your property, or you damage someone else’s things.',
            'Extra living costs: a hotel or meals if you can’t live at home for a while after a claim.',
          ],
        },
        {
          kind: 'quiz',
          question:
            'A guest slips on your icy steps and gets hurt. Which part of your policy helps?',
          options: ['Building', 'Liability', 'Extra living costs'],
          answer: 1,
          explain:
            'Liability coverage helps when someone is hurt on your property or you damage their things.',
        },
        {
          kind: 'content',
          title: 'Often NOT covered unless you add it',
          points: [
            'Floods and earthquakes',
            'Damage from poor upkeep, like pipes that freeze while you are away',
            'A business you run from home',
          ],
          tip: {
            title: 'Read the exclusions',
            text: 'The “exclusions” part of your policy lists what isn’t covered. Ask the insurer to explain anything you don’t understand.',
          },
        },
        {
          kind: 'content',
          title: 'The deductible',
          body: [
            'The deductible is the part of a claim you pay yourself. The insurer pays the rest, up to your limit.',
          ],
          example: {
            title: 'A made-up example',
            lines: [
              'A storm causes $5,000 of damage.',
              'Your deductible is $1,000.',
              'You pay $1,000. The insurer pays $4,000.',
            ],
          },
          tip: {
            title: 'Higher deductible, lower price',
            text: 'A higher deductible usually means a cheaper policy, but more to pay yourself if something happens. Pick an amount you could pay tomorrow.',
          },
        },
        {
          kind: 'quiz',
          question:
            'Your deductible is $1,000 and you have $5,000 of covered damage. How much do you pay?',
          options: ['$0', '$1,000', '$5,000'],
          answer: 1,
          explain: 'You pay the deductible, $1,000. The insurer pays the other $4,000.',
        },
        {
          kind: 'content',
          title: 'Getting a good policy',
          points: [
            'Get quotes from more than one insurer or broker.',
            'Compare what is covered, not just the price.',
            'Ask about adding coverage for things that are often left out.',
            'Tell your insurer about big changes, like renovations or renting out a room.',
          ],
        },
        {
          kind: 'content',
          title: 'Make a claim easier',
          points: [
            'Keep a list or photos of your belongings, with receipts.',
            'Store copies online or somewhere outside the home.',
            'After damage, take photos and call your insurer as soon as you can.',
          ],
        },
      ],
      video: {
        keyPoints: [
          'Your lender will want your home insured.',
          'A policy usually covers the building, belongings, liability and extra living costs.',
          'Floods, earthquakes and poor upkeep are often not covered unless you add them.',
          'The deductible is the part of a claim you pay yourself.',
          'Compare quotes, and keep photos and receipts of your belongings.',
        ],
        script:
          'Welcome back. Home insurance helps pay for damage or loss, so one bad day doesn’t ruin your finances, and if you have a mortgage, your lender will want it. A policy usually has four parts: the building, your belongings, liability if someone is hurt on your property, and extra living costs if you can’t live at home for a while. Some things are often not covered unless you add them, like floods, earthquakes, damage from poor upkeep, or a business you run from home. Read the exclusions. The deductible is the part of a claim you pay yourself. With a one thousand dollar deductible and five thousand dollars of damage, you pay one thousand and the insurer pays four. Get quotes from more than one insurer, compare what is covered, and keep photos and receipts of your belongings. See you in the next lesson.',
      },
    },

    8: {
      minutes: 9,
      slides: [
        {
          kind: 'content',
          title: 'No landlord to call',
          body: [
            'As a homeowner, every repair is yours. The good news: small jobs done on time help you avoid big, expensive repairs later.',
            'You don’t need to be handy. You need a simple plan, a little money set aside, and the phone numbers of people you trust.',
          ],
        },
        {
          kind: 'content',
          title: 'Spring and summer',
          points: [
            'Spring: check the roof and eavestroughs after winter.',
            'Spring: make sure the ground slopes away from the house, so water drains away.',
            'Summer: look for cracks in walls and the foundation.',
            'Summer: check windows and doors close and seal well.',
          ],
        },
        {
          kind: 'content',
          title: 'Fall and winter',
          points: [
            'Fall: clean the eavestroughs.',
            'Fall: have your furnace serviced before the cold comes.',
            'Winter: clear snow and ice from walkways and steps.',
            'Winter: keep the home heated, even when you’re away, so pipes don’t freeze.',
          ],
          tip: {
            title: 'All year',
            text: 'Change furnace filters regularly, and test smoke and carbon monoxide alarms.',
          },
        },
        {
          kind: 'quiz',
          question: 'When is the best time to have your furnace serviced?',
          options: [
            'In the middle of winter',
            'In the fall, before it gets cold',
            'Only when it breaks',
          ],
          answer: 1,
          explain:
            'Fall, before winter. A furnace that breaks in January is an emergency, and often more expensive.',
        },
        {
          kind: 'content',
          title: 'Things that wear out',
          body: ['Some parts of a home don’t last forever and will need replacing one day:'],
          points: ['Roof', 'Furnace', 'Water heater', 'Appliances'],
          tip: {
            title: 'Ask before you buy',
            text: 'Ask the home inspector how old these are. An old roof or furnace means a big bill may be coming soon.',
          },
        },
        {
          kind: 'content',
          title: 'Two savings pots',
          points: [
            'Upkeep: save 1% to 3% of your home’s value each year for repairs and maintenance.',
            'Emergencies: CMHC suggests keeping at least three months of mortgage payments saved.',
          ],
          example: {
            title: 'A made-up example: $300,000 home, $1,745 mortgage',
            lines: [
              'Upkeep: $3,000 to $9,000 a year ($250 to $750 a month)',
              'Emergency fund: at least 3 × $1,745 = $5,235',
            ],
          },
        },
        {
          kind: 'quiz',
          question: 'CMHC suggests an emergency fund of at least how much?',
          options: [
            'One week of groceries',
            'Three months of mortgage payments',
            'The whole down payment again',
          ],
          answer: 1,
          explain:
            'At least three months of mortgage payments, so a job loss or big repair doesn’t put your home at risk.',
        },
        {
          kind: 'content',
          title: 'You did it!',
          body: [
            'You’ve finished the whole learning path: deciding if now is right, the real costs, closing costs, mortgages, taxes and utilities, the legal steps, insurance and upkeep.',
            'Next, use the Tools to try your own numbers, and work through the buying checklist one step at a time.',
          ],
        },
      ],
      video: {
        keyPoints: [
          'Small jobs done on time prevent big repairs later.',
          'Each season has simple tasks: roof, eavestroughs, furnace, snow, pipes.',
          'Roofs, furnaces, water heaters and appliances wear out: ask their age before you buy.',
          'Save 1% to 3% of the home’s value each year for upkeep.',
          'Keep at least three months of mortgage payments for emergencies.',
        ],
        script:
          'Welcome back to the last lesson. As a homeowner, there is no landlord to call, but small jobs done on time help you avoid big repairs. In spring, check the roof and eavestroughs, and make sure water drains away from the house. In summer, look for cracks and check windows and doors. In fall, clean the eavestroughs and have your furnace serviced. In winter, clear snow and keep the home heated so pipes don’t freeze. All year, change furnace filters and test your smoke and carbon monoxide alarms. Roofs, furnaces, water heaters and appliances wear out, so ask the home inspector how old they are. Save one to three percent of your home’s value each year for upkeep, and keep at least three months of mortgage payments for emergencies. Congratulations, you have finished the learning path. Try your numbers in the Tools, and good luck on your journey home.',
      },
    },
  };
