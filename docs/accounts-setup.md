# Setting up accounts (step 4)

The app's sign-up, log-in and Profile screens are built. They need a free **Supabase** project
to save anything. Until you do part A, the app runs in **demo mode**: it looks the same, shows
sample data, and saves nothing.

| Part | What it turns on | Cost | When to do it |
| --- | --- | --- | --- |
| A. Supabase | Email and password accounts, saved progress, delete my account | Free to start | Before testing with real people (step 6) |
| B. Google sign-in | "Continue with Google" button | Free | Any time before the store launch |
| C. Apple sign-in | "Continue with Apple" button | Apple Developer Program, about US$99 a year | Before the iPhone store launch (you need this account to publish on the App Store anyway) |

**Important:** if the app offers Google sign-in on iPhone, Apple's rules say it must also offer
Apple sign-in. So turn on B and C together for the iPhone version, or neither.

Google and Apple sign-in **do not work in Expo Go**. They need a "development build" of the
app, which we will make together in step 6. Email and password works in Expo Go.

---

## A. Supabase (about 20 minutes)

1. Go to <https://supabase.com> and sign up (the free plan is fine).
2. Click **New project**.
   - Name: `homlume`
   - Database password: click **Generate**, then save it in your password manager.
   - Region: **Canada (Central)**. This keeps people's data in Canada (Montréal).
   - Click **Create new project** and wait a minute or two.
3. **Create the tables.** In the left menu, open **SQL Editor**, click **New query**, paste
   everything from `supabase/migrations/20261217000000_accounts.sql`, and click **Run**.
   It should say "Success. No rows returned". Then do the same with
   `supabase/migrations/20261217010000_checklist.sql` (the buying checklist).
4. **Add the app's web addresses.** Left menu, **Authentication**, then **URL Configuration**.
   - Site URL: `https://homlume.com`
   - Under **Redirect URLs**, add these two:
     - `homlume://**`
     - `exp://**` (only needed while testing with Expo Go)
5. **Check the email settings.** **Authentication**, then **Sign In / Providers**, then **Email**.
   Keep **Confirm email** switched on, so people prove the email address is theirs.
   Supabase's built-in email sender only sends a few emails an hour. Before testing with real
   people, connect your Google Workspace email (hello@homlume.com) under
   **Authentication, Emails, SMTP Settings**. We can do that together.
6. **Copy the two keys into the app.**
   - Open **Project Settings**, then **API Keys**. Copy the **Project URL** and the
     **Publishable key** (starts with `sb_publishable_`).
   - In the `homlume-app` folder, copy `.env.example` to a new file named `.env` and paste the
     two values after the `=` signs.
   - Never put the **secret** or **service_role** key in this file or anywhere in the app.
   - The `.env` file is never uploaded to GitHub (it is in `.gitignore`).
7. **Turn on "Delete my account".** This needs one small server function. Either:
   - ask me and I'll walk you through it, or
   - with the Supabase command line tool: `npx supabase login`, then
     `npx supabase link`, then `npx supabase functions deploy delete-account`.
8. Restart the app (`npx expo start`). The "Sample data" tags disappear, and sign-up creates a real
   account. You'll get a confirmation email.

## B. Google sign-in (about 30 minutes, free)

1. Go to <https://console.cloud.google.com> and sign in with your Homlume Google account.
2. Create a project called `Homlume`.
3. **APIs and Services, OAuth consent screen** (also called "Google Auth Platform"):
   app name Homlume, support email hello@homlume.com, add the homlume.com domain, and link to
   the privacy policy once it is on the website.
4. **Credentials, Create credentials, OAuth client ID**, type **Web application**.
   Under **Authorized redirect URIs**, paste the **Callback URL** shown in Supabase under
   **Authentication, Sign In / Providers, Google**.
5. Copy the **Client ID** and **Client secret** into that Google page in Supabase and switch it on.
6. In `.env`, set `EXPO_PUBLIC_ENABLE_GOOGLE_SIGN_IN=true`.

## C. Apple sign-in (Apple Developer account needed)

1. Join the **Apple Developer Program** at <https://developer.apple.com/programs/> (about
   US$99 a year). Enrol as an individual for now (see the lawyer questions about the business
   name). Approval can take a few days.
2. In **Certificates, Identifiers and Profiles**:
   - Make an **App ID** `com.homlume.app` with **Sign in with Apple** ticked.
   - Make a **Services ID** (for example `com.homlume.app.signin`) and give it the Supabase
     Apple **Callback URL**.
   - Make a **Key** with Sign in with Apple ticked and download the `.p8` file. Keep it safe.
3. In Supabase, **Authentication, Sign In / Providers, Apple**: switch it on and fill in the IDs
   and secret, following Supabase's on-screen steps. (Apple makes this secret expire every six
   months, so we'll set a reminder.)
4. In `.env`, set `EXPO_PUBLIC_ENABLE_APPLE_SIGN_IN=true`.

---

## What the app saves, and where

- **profiles**: name, journey stage, province, when the terms were accepted.
- **lesson_progress**: which lessons are done or saved, and when.
- **checklist_progress**: which buying checklist steps are ticked, and when.
- The cost calculator saves nothing.
- Email and password are handled by Supabase's sign-in system. Passwords are stored scrambled.
- Every table only lets a person read and change **their own** rows.
- **Delete my account** in Profile removes the account and everything above, straight away.
- **Download my data** in Profile gives the person a copy of everything above.

The draft privacy policy and terms are in the app (Profile, then Privacy policy / Terms of use),
with copies in `docs/privacy-policy.md` and `docs/terms-of-use.md`. They are drafts for the
lawyer and say so on screen.
