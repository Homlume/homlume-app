# Homlume app

**Owning a home, made clear.**

This is the Homlume phone app (iPhone and Android). It is built with **Expo**, a free toolkit
that lets one set of code run on both kinds of phone.

Right now the app is at **step 1 of the v1 build plan: setup**. It opens on the Homlume splash
screen and has four tabs at the bottom: **Home, Learn, Tools and Profile**. Each tab is a
placeholder for now that says what will go there. It uses the colours and fonts from the Brand
kit in Figma.

<img src="docs/preview-home.png" alt="The Home tab of the Homlume app" width="280">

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
| The four tabs and their icons | `src/app/(tabs)/_layout.tsx` |
| Home, Learn, Tools, Profile screens | `src/app/(tabs)/index.tsx`, `learn.tsx`, `tools.tsx`, `profile.tsx` |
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

1. **Setup** (this step): app skeleton, four tabs, brand colours and fonts.
2. Look and feel: real screens from the Figma designs.
3. Lessons.
4. Accounts and the privacy policy.
5. Tools: cost calculator and buying checklist.
6. Testing with 10 to 20 people, then the app stores (after the lawyer review).

## For developers

```
npm install
npx expo start         # start the dev server
npm run typecheck      # check the TypeScript
```

Built with Expo SDK 58, Expo Router (file-based navigation in `src/app/`) and TypeScript.
Add packages with `npx expo install <package>` so the versions match the SDK.
