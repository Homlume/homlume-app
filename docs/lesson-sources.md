# Lesson fact-check notes

Checked on **17 December 2026**. Every number in the lessons comes from an official source
listed here. The lesson text is written in our own words, not copied. Re-check before launch and
at least once a year, because these rules and amounts change.

Not financial, legal or tax advice. A licensed professional and the lawyer review should look at
the lessons before launch.

| Lesson | Claim in the app | Source | What the source says |
| --- | --- | --- | --- |
| 1 | FHSA: $8,000 a year, $40,000 in total | [CRA: First Home Savings Account](https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2025/make-most-your-first-home-savings-account.html) | $8,000 participation room per year, $40,000 lifetime |
| 1 | Home Buyers' Plan: up to $60,000 from an RRSP, paid back over 15 years | [CRA: The Home Buyers' Plan](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html) (17 Feb 2026) | $60,000 limit; 15-year repayment, starting the 5th year after the first withdrawal for 2026 to 2028 withdrawals |
| 1 | Federal tax credit on up to $10,000 | [CRA: Line 31270](https://www.canada.ca/line-31270) | Claim up to $10,000; first-time buyer = no owned home in the year or 4 years before |
| 1 | Owning vs renting trade-offs, questions to ask | [CMHC: Decide if homeownership is right for you](https://www.cmhc-schl.gc.ca/en/co/buho/step-by-step/1-decide-if-homeownership-right-for-you.cfm) | Lists stability, costs, maintenance time; pros and cons of each |
| 2 | Ongoing and occasional costs list | [FCAC: Planning your housing budget](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/planning-housing-budget.html) (15 Oct 2025) | Budget worksheet lists these items |
| 2, 8 | Maintenance: 1% to 3% of the home's value per year | FCAC: Planning your housing budget | "one to three percent annually of the value of the home" |
| 2 | Housing costs under about 39% of gross income, all debts under about 44%; half of condo fees counted | [CMHC: General requirements](https://cmhc-schl.gc.ca/en/buying/mortgage-loan-insurance-for-consumers/what-are-the-general-requirements-to-qualify-for-homeowner-mortgage-loan-insurance) and [CMHC: Calculating GDS/TDS](https://www.cmhc-schl.gc.ca/en/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/calculating-gds-tds) | GDS 39%, TDS 44%; GDS includes 50% of condo fees |
| 3 | **Closing costs about 1.5% to 4% of the price (the line from Figma)** | CMHC: General requirements (published 5 Jun 2020) | **Confirmed.** CMHC says closing costs are equivalent to 1.5% to 4% of the purchase price. Reworded in our own words. |
| 3 | Closing cost items (lawyer, registration, inspection, appraisal, adjustments, insurance) | [CMHC: How much will my home really cost?](https://www.cmhc-schl.gc.ca/en/finance-and-investing/mortgage-loan-insurance/the-resource/how-much-will-my-home-really-cost) | Lists these one-time costs |
| 3 | Saskatchewan title transfer fee 0.4% of value; mortgage registration from $180 under $250,000 | [ISC: Land Titles fees](https://www.isc.ca/LandTitles/Pages/LandTitlesFees.aspx) (fees as of 4 May 2024) | 0.4% for transfers over $6,300; mortgage $180 up to $249,999.99 |
| 4 | Minimum down payment table (5% / 10% / 20%, $500,000 and $1.5 million) | [FCAC: Down payment](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html) (15 Oct 2025) | Same table. Note: the same page also says insurance isn't available at "$1 million or more", which conflicts with its own table. We avoided stating an insurance price cap. |
| 4 | Mortgage loan insurance 0.6% to 4.5% of the loan, usually needed under 20% down | FCAC: Down payment | Same |
| 4 | Term and amortization; 25 years, or 30 for first-time buyers or new builds, under 20% down | [FCAC: Terms and amortization](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-terms-amortization.html) (15 Oct 2025) | Same |
| 4 | Stress test: contract rate + 2% or 5.25%, whichever is higher | [OSFI: Minimum qualifying rate](https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages) (29 Jan 2026) | Same (OSFI rule is for uninsured mortgages; CMHC applies the same rate to insured ones) |
| 5 | Regina: tax on 80% of assessed value; city, library, school rates; billed in May, due June 30 | [City of Regina: How property taxes are calculated](https://www.regina.ca/home-property/residential-property-tax/How-Property-Taxes-are-Calculated/) | Same (2026 rates) |
| 5 | TIPPS monthly payments | [City of Regina: Property tax](https://www.regina.ca/home-property/residential-property-tax/property-tax/) | 12 automatic monthly payments |
| 6 | Lawyer's role, conditions, title search, statement of adjustments, insurance with lender named | [Law Society of Saskatchewan checklist](https://www.lawsociety.sk.ca/wp-content/uploads/ResidentialPurchasesSales.pdf) and [PLEA Saskatchewan](https://plea.org/housing/buying-selling/contract-for-purchase-sale/lawyers) | Same |
| 7 | What home insurance covers and often excludes; deductible | [FCAC: Home insurance](https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html) (16 Oct 2025) | Same |
| 8 | Keep at least 3 months of mortgage payments saved | [CMHC: Now that you're a homeowner](https://cmhc-schl.gc.ca/en/finance-and-investing/mortgage-loan-insurance/the-resource/now-that-youre-homeowner) | Same |

## Not from a single official source

- **Lesson 8 seasonal checklist** (eavestroughs, furnace service, filters, alarms). This is common
  home-care advice, not a rule or a number. A home inspector or the lawyer review can confirm it.
- **"$300,000 home" examples** are our own arithmetic using the sourced percentages.
- **"Saskatchewan has no separate land transfer tax"**. ISC charges a title fee instead. Worth confirming with the lawyer.

## In-depth slides (all 8 lessons), 17 December 2026

The slides, quizzes and video scripts (lessons 1 to 3 on 17 Dec, 4 to 8 later that day) in `src/data/lesson-slides.ts` only use facts already checked
above, plus the Saskatchewan 6% sales tax on mortgage insurance (paid in cash at closing), and the CMHC premium rates (4.00% / 3.10% / 2.80%), both checked for
the cost calculator (see `docs/calculator-rules.md`). Worked examples use round, made-up numbers and
say so on screen.
