# Sharing the demo with testers

The demo is the app in **demo mode**. It shows sample data, nothing is saved, and there are no
real accounts. It is for a few friendly testers, not the public. The app stores wait for the
lawyer review.

## Easiest: a private web link (free, works on any phone)

Testers open a link in their phone's browser. They don't need to install anything.

1. Get `homlume-demo-web.zip` (in the project files, or make it yourself, see below) and unzip
   it. You get a folder called `homlume-demo`.
2. Go to <https://app.netlify.com>, open **Sites**, and use **Add new site, Deploy manually**.
   Drag the `homlume-demo` folder onto the page.
   **Make it a NEW site. Don't drop it on your homlume.com website.**
3. Netlify gives the site a random address. Under **Site configuration, Change site name**,
   pick something hard to guess, such as `homlume-demo-7q4k`. Your link becomes
   `https://homlume-demo-7q4k.netlify.app`.
4. Send that link to your testers, with the feedback form.

The demo asks search engines not to list it, but anyone with the link can open it. To take it
down, delete the site in Netlify.

**Good to know:** the web version looks like the app but isn't identical. The tab bar and
scrolling feel a little different from a real phone app.

## Later: a real app on testers' phones

| Phone | How | Cost |
| --- | --- | --- |
| Android | An EAS "preview" build: one install file (APK) you send by link | Free Expo account (free plan has a monthly build limit) |
| iPhone | TestFlight | Apple Developer Program, about US$99 a year |

We'll set these up in step 6, together with Supabase, so testers can create real accounts.

## Making the web demo yourself

Delete or rename the `.env` file first so the demo stays in demo mode. Then, in the
`homlume-app` folder:

```
npx expo export --platform web
```

The demo is in the new `dist` folder. Drag that folder to Netlify, as in step 2.

## Tester feedback form (5 minutes)

Suggested questions, for Tally or Google Forms:

1. Where are you in your home journey? (New to Canada / Renting now / Saving to buy / Already own)
2. On a scale of 1 to 5, how easy was the app to understand?
3. Which lesson did you open? Was anything confusing or missing?
4. Did you try the cost calculator? Did the numbers make sense to you? (Yes / Partly / No, why?)
5. Was anything on the checklist missing, or in the wrong order?
6. What was the most useful thing in the app?
7. What would stop you from using it?
8. Would you recommend it to a friend who is buying a first home? (0 to 10)
9. Anything else? (optional)
10. May we contact you about your answers? (optional email)

Keep the form anonymous unless they choose to leave an email.
