# Lesson summary videos (AI presenter)

Each lesson ends with a short summary video. Freida chose a **realistic AI presenter**
(17 Dec 2026). Until a video is added, the app shows "Video coming soon" and an "In short" list.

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

## Scripts (lessons 1 to 3)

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
