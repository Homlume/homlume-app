# Lesson summary videos (AI presenter)

Each lesson ends with a short summary video. Freida chose a **realistic AI presenter**
(17 Dec 2026), then decided to leave the pages as "Video coming soon" for now. No videos are being made yet. Until a video is added, the app shows "Video coming soon" and an "In short" list.

## Options and cost (checked 17 December 2026, US dollars, before tax)

| Tool | Plan | Price | What you get | Notes |
| --- | --- | --- | --- | --- |
| [HeyGen](https://www.heygen.com/pricing) | Free | $0 | 3 videos a month, up to 1 minute, watermark | Good to try a presenter first. Watermark means not for the app. |
| HeyGen | Creator | $29 a month ($24 a month billed yearly) | No watermark, 700+ stock presenters, videos up to 30 min | **Recommended.** One month is enough to make all 8 videos, then cancel. |
| [Synthesia](https://www.synthesia.io/pricing) | Starter | $19 a month ($14 a month billed yearly) | About 12 minutes of video a month, 125+ presenters, no watermark | Cheaper, but 8 videos of about 75 seconds is about 10 minutes, so very little room for redos. |
| Synthesia | Free | $0 | 10 min a month, watermark, no download | Can't be used in the app (no download). |

Prices change often. Check the pricing page before paying.

## Rules we follow

- **Say it is AI.** The app shows "This video uses an AI-generated presenter." under every video,
  and the video should say it on screen too (a small label is enough).
- **Only use a presenter you have the right to use.** Use the tool's stock presenters, which are
  licensed for this. Never make a presenter that looks or sounds like a real person without that
  person's written consent. If Freida ever wants her own face or voice, that is her choice, but
  remember her rule about keeping her name off the website.
- **Check the plan allows business use** in the tool's terms before publishing.
- **Facts stay the same.** The presenter reads the script below word for word. If a fact changes,
  update the lesson first, then the script, then remake the video.

## How to make one (about 15 minutes each)

1. In the tool, start a new video in **landscape (16:9)**.
2. Pick one stock presenter and use the same one for all 8 lessons. Choose a friendly, clear
   voice with a Canadian or neutral English accent, at a slightly slow speed.
3. Paste the lesson's script below. Add the Homlume logo in a corner and the label
   "AI-generated presenter".
4. Preview, fix any word it says strangely (for example "FHSA" or "RRSP": spell it out in the
   script if needed), then export as **MP4**.
5. Send the MP4 files to Claude. They go online with the app (or in Supabase storage), and the
   link goes in `src/data/lesson-slides.ts` under `video.url` for each lesson.

## Scripts (all 8 lessons)

The same scripts are kept in `src/data/lesson-slides.ts` (`video.script`).

### Lesson 1: Is owning right for you now?

_About 73 seconds (183 words)._

Hi, and welcome to Homlume. Should you buy a home now, or wait? There is no wrong answer. Renting first is not wasting money: it can give you time to save, build your credit and choose where you want to live. Start with five honest questions. Is your income steady? Do you have savings for the down payment and the costs on top? Could you still pay if interest rates went up? Do you have time or money for repairs? And are you comfortable with a big loan? Owning lets you build equity, the part of the home you own, but you also pay property tax, insurance and every repair. Renting costs less to start and is easier to leave, but rent can go up. If you are a first-time buyer, look at the First Home Savings Account, where you can save up to eight thousand dollars a year, and the Home Buyers’ Plan, which lets you use up to sixty thousand dollars from your RRSP. Whatever you decide, waiting with a plan is still a plan. See you in the next lesson.

### Lesson 2: The real costs of owning

_About 64 seconds (159 words)._

Welcome back. When you buy a home, the mortgage is only part of the story. Every month or year you will also pay property tax, home insurance, heat, power and water, internet, maybe condo fees, and repairs. Some costs come now and then, like snow removal, a new fridge or a new roof. A simple guide is to save one to three percent of your home’s value each year for upkeep. On a three hundred thousand dollar home, that is about two hundred and fifty to seven hundred and fifty dollars a month. Lenders check two things: your housing costs should usually stay under about thirty-nine percent of your income before tax, and all your debts together under about forty-four percent. But lenders don’t count groceries, childcare or savings. So add up your real month, try a few prices in the cost calculator, and choose a payment that still lets you live well. See you in the next lesson.

### Lesson 3: Closing costs

_About 68 seconds (170 words)._

Welcome back. Closing day is when the home becomes yours, and you need more than your down payment. Closing costs include your lawyer’s fees, registering the title and the mortgage, a home inspection, sometimes an appraisal, home insurance and adjustments. CMHC suggests planning for about one and a half to four percent of the price. On a three hundred thousand dollar home, that is about four thousand five hundred to twelve thousand dollars. In Saskatchewan there is no land transfer tax, but the land titles office, ISC, charges a fee of point four percent of the home’s value, twelve hundred dollars on that same home, plus a fee to register your mortgage. If your down payment is under twenty percent, there is also six percent sales tax on your mortgage insurance, paid in cash at closing. Adjustments settle up bills with the seller, so you each pay only for your own days. Ask your lawyer for an estimate early, and keep that money ready. See you in the next lesson.

### Lesson 4: How mortgages work

_About 70 seconds (174 words)._

Welcome back. A mortgage is a loan to buy a home, and the home is the guarantee. Each payment pays some interest and pays back some of the loan. In Canada, the minimum down payment is five percent on a home up to five hundred thousand dollars, ten percent on the part above that, and twenty percent if the home costs one and a half million or more. Put down less than twenty percent, and you pay mortgage loan insurance. It protects the lender, not you, and it usually costs between about three and four percent of the loan. Two words to know: amortization is the total time to pay off the loan, like twenty-five years. The term is your current contract, often five years, and then you renew. A longer amortization means smaller payments, but much more interest. Finally, lenders stress test you at your rate plus two percent, or five point two five percent, whichever is higher. Get pre-approved, and talk to more than one lender. See you in the next lesson.

### Lesson 5: Property taxes and utilities

_About 57 seconds (143 words)._

Welcome back. When you own a home, you pay property tax and utilities. Property tax pays for roads, snow clearing, parks, libraries and schools. In Regina, the city gives your home an assessed value, tax is charged on eighty percent of it, and the city, library and school rates are applied. The bill comes in May and is due June thirtieth, or you can join TIPPS and pay monthly. Some lenders pay the tax for you as part of your mortgage payment, so ask yours. Then there are utilities: electricity, heating, water and sewer, internet and phone. Set them up in your name before closing day. And remember that prairie winters make heating costs much higher. Before you buy, ask for last year’s property tax and utility bills, so you know the real cost of the home. See you in the next lesson.

### Lesson 6: Legal steps and your lawyer

_About 60 seconds (149 words)._

Welcome back. In Saskatchewan, a lawyer handles the legal side of buying a home, so choose one before you sign an offer. First, you make an offer, usually with conditions, like getting your mortgage approved and a home inspection. If a condition isn’t met, you can usually walk away. Once the conditions are met or removed, the deal is firm. Next, your lawyer checks the title, to make sure the seller really owns the home and there are no debts registered against it. Then your lawyer prepares the papers, works with your lender, and prepares a statement of adjustments, which splits costs like property tax with the seller. Make sure your home insurance is in place before closing day: your lender will ask for proof. On closing day, the money moves, the title is registered in your name, and you get the keys. See you in the next lesson.

### Lesson 7: Home insurance

_About 58 seconds (144 words)._

Welcome back. Home insurance helps pay for damage or loss, so one bad day doesn’t ruin your finances, and if you have a mortgage, your lender will want it. A policy usually has four parts: the building, your belongings, liability if someone is hurt on your property, and extra living costs if you can’t live at home for a while. Some things are often not covered unless you add them, like floods, earthquakes, damage from poor upkeep, or a business you run from home. Read the exclusions. The deductible is the part of a claim you pay yourself. With a one thousand dollar deductible and five thousand dollars of damage, you pay one thousand and the insurer pays four. Get quotes from more than one insurer, compare what is covered, and keep photos and receipts of your belongings. See you in the next lesson.

### Lesson 8: Maintenance and repairs

_About 60 seconds (149 words)._

Welcome back to the last lesson. As a homeowner, there is no landlord to call, but small jobs done on time help you avoid big repairs. In spring, check the roof and eavestroughs, and make sure water drains away from the house. In summer, look for cracks and check windows and doors. In fall, clean the eavestroughs and have your furnace serviced. In winter, clear snow and keep the home heated so pipes don’t freeze. All year, change furnace filters and test your smoke and carbon monoxide alarms. Roofs, furnaces, water heaters and appliances wear out, so ask the home inspector how old they are. Save one to three percent of your home’s value each year for upkeep, and keep at least three months of mortgage payments for emergencies. Congratulations, you have finished the learning path. Try your numbers in the Tools, and good luck on your journey home.


