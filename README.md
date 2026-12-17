# Homlume app

**Owning a home, made clear.**

This is the Homlume phone app (iPhone and Android). It is built with **Expo**, a free toolkit
that lets one set of code run on both kinds of phone.

Right now the app is at **steps 4 and 5 of the v1 build plan: accounts, the privacy policy and the tools**. The
screens are built from the Figma designs. All 8 lessons have real, fact-checked text with their
sources (see [docs/lesson-sources.md](docs/lesson-sources.md)).

**Demo mode or real accounts.** Until a Supabase project is connected, the app runs in
**demo mode**: it shows sample data and saves nothing. Once you follow
[docs/accounts-setup.md](docs/accounts-setup.md) (part A) and create the `.env` file, people can
sign up with email and password, their progress is saved, and Profile lets them edit their
details, download their data or delete their account. Google and Apple buttons appear only after
parts B and C of that guide.

The screens:

1. **Welcome** (navy screen with the roof-and-check icon)
2. **Sign up** and **Log in** (email and password, forgot password; Google and Apple when switched on)
3. **Home** (your journey progress, next step, this week)
4. **Learn** (the 8-topic learning path)
5. **Lesson** (each lesson, its sources and the not-advice notice, with Save and Mark as done)

6. **Profile** (your details, download my data, delete my account, privacy policy, terms, log out)
7. **Privacy policy** and **Terms of use** (drafts for the lawyer, marked as drafts on screen)

8. **Tools**: a **cost calculator** (down payment, mortgage insurance, monthly costs, cash for
   closing day, a stress test guide) and a **home buying checklist** (19 steps, each linked to
   its lesson). The rules behind the calculator are in [docs/calculator-rules.md](docs/calculator-rules.md).

<img src="docs/preview-tools.png" alt="Tools, cost calculator and checklist screens" width="100%">

<img src="docs/preview-screens.png" alt="Welcome, Sign up, Home, Learn and Lesson screens" width="100%">

## See the app on your phone (Expo Go)

You do this on a computer, and your phone opens the app. It takes about 15 minutes the first
time and 1 minute after that.

### One-time setup

1. **On your phone**, install the free **Expo Go** app from the App Store (iPhone) or Google Play (Android).
2. **On your computer**, install **Node.js** (the "LTS" version) from <https://nodejs.org>. Click
   through the installer with the default options.
3. **Get the app's files.** On this GitHub page, click the green **Code** button, then
   **Download ZIP**. Unzip it into your Documents folder, so you have a folder such as
   `Documents\homlume-app`.
4. **Open a terminal in that folder.** In VS Code: **File, Open Folder**, pick `homlume-app`,
   then **Terminal, New Terminal**.
5. Type this and press Enter (it downloads the building blocks, a few minutes the first time):

   ```
   npm install
   ```

### Every time you want to see the app

1. In the terminal in the `homlume-app` folder, type this and press Enter:

   ```
   npx expo start
   ```

2. A big square **QR code** appears in the terminal.
3. **iPhone:** open the normal **Camera** app, point it at the QR code and tap the banner.
   **Android:** open **Expo Go** and tap **Scan QR code**.
4. The Homlume app opens on your phone. Tap the tabs at the bottom to move around.
5. To stop, click in the terminal and press **Ctrl + C**.

**Tips**

- Your phone and computer must be on the **same Wi-Fi**. If the phone can't connect, stop the
  app and start it with `npx expo start --tunnel` instead.
- Want to see it in a web browser instead? After `npx expo start`, press **w** in the terminal.
- When a newer version of the app is on GitHub, download the ZIP again (or use GitHub Desktop)
  and run `npm install` once before `npx expo start`.

## Where things live

| What | Where |
| --- | --- |
| Brand colours and fonts | `src/theme.ts` |
| Welcome and Sign up screens | `src/app/index.tsx`, `src/app/sign-up.tsx` |
| The four tabs and their icons | `src/app/(tabs)/_layout.tsx` |
| Home, Learn, Tools, Profile screens | `src/app/(tabs)/home.tsx`, `learn.tsx`, `tools.tsx`, `profile.tsx` |
| Lesson page | `src/app/lesson/[id].tsx` |
| Lesson text and sources | `src/data/lessons.ts` |
| Fact-check notes for every lesson | `docs/lesson-sources.md` |
| Progress and profile (saved in Supabase, or sample data in demo mode) | `src/state/progress.tsx` |
| Sign-in logic (email, Google, Apple, reset, delete) | `src/state/auth.tsx` |
| Supabase connection and on/off switches | `src/lib/supabase.ts`, `src/lib/config.ts`, `.env.example` |
| Database tables and privacy rules | `supabase/migrations/` |
| "Delete my account" server function | `supabase/functions/delete-account/` |
| Cost calculator maths and rules | `src/lib/costs.ts`, `docs/calculator-rules.md` |
| Calculator and checklist screens | `src/app/tools/` |
| Checklist steps | `src/data/checklist.ts` |
| Privacy policy and terms (draft) | `src/data/legal.ts`, copies in `docs/` |
| How to set up accounts | `docs/accounts-setup.md` |
| Buttons, cards, tags, chips, icons | `src/components/ui/` |
| The "Homlume" wordmark with the yellow dot | `src/components/Wordmark.tsx` |
| App icon and splash screen images | `assets/` |
| App name and settings | `app.json` |

## Brand settings used

| Name | Colour | Used for |
| --- | --- | --- |
| Navy | `#192853` | Main colour, text, splash screen |
| Yellow | `#FFE14F` | Accent (decoration only, never yellow text on light backgrounds) |
| White | `#FFFFFF` | Cards, tab bar, text on navy |
| Background | `#F7F8FC` | Screen background |
| Neutral | `#E5E5E5` | Neutral fills |
| Muted text | `#596678` | Secondary text, tabs that are not selected |
| Border | `#D9DEE5` | Card and tab bar edges |

Fonts: **Nunito ExtraBold** for the wordmark and headings, **Inter** for everything else. Both are
free to use (Open Font License).

## What v1 will and won't include

v1 is **education only, free, in English**: welcome and sign-up, an "about you" step, Home,
the learning path and lessons, a cost calculator, a buying checklist, and a Profile where people
can download or delete their data.

Not in v1: payments, lender or rate comparisons, home listings, or matching with professionals.
Those wait until after the lawyer review.

## The build plan, step by step

1. **Setup** (done): app skeleton, four tabs, brand colours and fonts.
2. **Look and feel** (done): real screens from the Figma designs.
3. **Lessons** (done): 8 plain-language lessons, fact-checked, with sources.
4. **Accounts and the privacy policy** (this step).
5. **Tools: cost calculator and buying checklist** (this step).
6. Testing with 10 to 20 people, then the app stores (after the lawyer review).

## For developers

```
npm install
npx expo start         # start the dev server
npm run typecheck      # check the TypeScript
```

Built with Expo SDK 58, Expo Router (file-based navigation in `src/app/`) and TypeScript.
Add packages with `npx expo install <package>` so the versions match the SDK.
