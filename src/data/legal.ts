/**
 * DRAFT privacy policy and terms of use, for the lawyer to review before launch.
 * Written to match what the app actually does in v1. If the app starts
 * collecting anything new (analytics, crash reports, partners), update this first.
 * docs/privacy-policy.md and docs/terms-of-use.md are copies made from this file.
 */
import { config } from '@/lib/config';

export type LegalDoc = {
  title: string;
  status: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const contact = config.contactEmail;

export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  status: 'Draft for legal review, 17 December 2026. Not yet in effect.',
  intro:
    'Homlume is an education app about buying and owning a home in Canada. This policy explains what personal information we collect, why, where it is kept, and the choices you have. We follow Canada’s federal privacy law (PIPEDA).',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        `Homlume is based in Regina, Saskatchewan. For any privacy question or request, email ${contact}. The person who reads that inbox is responsible for privacy at Homlume.`,
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'When you create an account: your name, email address and password. Your password is stored scrambled (hashed) by our database provider; we never see it.',
        'If you sign in with Google or Apple: your name and email address from that account. Apple lets you hide your real email; if you do, we only get a forwarding address.',
        'What you tell us: where you are in your home journey (for example "Renting now") and your province.',
        'How you use the app: which lessons you have finished or saved, which buying checklist steps you have ticked, and when. Numbers you type into the cost calculator are not saved or sent anywhere.',
        'Technical records our providers keep to run and protect the service, such as sign-in times and IP addresses in security logs.',
        'We do not collect your location, contacts, photos, income, banking details or government ID. We do not use advertising or tracking tools.',
      ],
    },
    {
      heading: 'Why we use it',
      paragraphs: [
        'To create and secure your account, save your progress, show the right next lesson, and answer your questions.',
        'We do not sell your information, rent it, or share it with lenders, brokers, real estate agents or advertisers.',
        'If we ever want to use your information for something new, we will ask you first.',
      ],
    },
    {
      heading: 'Where it is kept',
      paragraphs: [
        'Your account and progress are stored with our database provider, Supabase, in its Canada (Central) region, which is in Montréal.',
        'Our providers may support or back up their services from other countries, including the United States, so your information may be accessed there under those countries’ laws. Sign-in emails are sent through our email provider. Google and Apple handle their own sign-in under their own privacy policies.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'We keep your information while your account is open. When you delete your account in the app, your account, profile and progress are deleted right away. Copies in our provider’s backups are removed automatically within a short time afterwards.',
      ],
    },
    {
      heading: 'Your choices and rights',
      paragraphs: [
        'See and download your data: Profile > Download my data.',
        'Correct your details: Profile > edit your name, journey stage or province.',
        'Delete everything: Profile > Delete my account.',
        `You can also email ${contact} to ask what we hold about you, to correct it, or to withdraw your consent. We will reply within 30 days.`,
        'If you are not happy with our answer, you can complain to the Office of the Privacy Commissioner of Canada (priv.gc.ca).',
      ],
    },
    {
      heading: 'Keeping it safe',
      paragraphs: [
        'Information is sent over encrypted connections. Database rules make sure each person can only read and change their own records. If a breach ever puts you at real risk of harm, we will tell you and the Privacy Commissioner as the law requires.',
      ],
    },
    {
      heading: 'Age',
      paragraphs: [
        'Homlume is meant for adults. Please do not create an account if you are under 18.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'If we change this policy, we will update the date above and tell you in the app before important changes take effect.',
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: 'Terms of Use',
  status: 'Draft for legal review, 17 December 2026. Not yet in effect.',
  intro:
    'These terms apply when you use the Homlume app. By creating an account, you agree to them.',
  sections: [
    {
      heading: 'Education only, not advice',
      paragraphs: [
        'Homlume gives general information about buying and owning a home in Canada. It is not financial, legal, tax, mortgage or real estate advice, and it does not take your personal situation into account.',
        'Rules, rates and amounts change. Always check with a licensed professional, such as a lawyer, mortgage professional or accountant, before you make a decision.',
        'Homlume is not a lender, mortgage broker, real estate brokerage or law firm.',
      ],
    },
    {
      heading: 'Your account',
      paragraphs: [
        'You must be 18 or older. Keep your password private and tell us if you think someone else has used your account. You can delete your account at any time in Profile.',
      ],
    },
    {
      heading: 'Fair use',
      paragraphs: [
        'Please do not try to break, overload or get around the security of the app, or copy its lessons to publish elsewhere.',
      ],
    },
    {
      heading: 'Our content',
      paragraphs: [
        'The lessons, design and name Homlume belong to Homlume. Links to government and other websites are for your information; we are not responsible for their content.',
      ],
    },
    {
      heading: 'No guarantees',
      paragraphs: [
        'We work to keep the lessons accurate and the app available, but we cannot promise that everything is always complete, current or error-free. To the extent the law allows, Homlume is not responsible for losses from decisions you make based on the app.',
      ],
    },
    {
      heading: 'Changes and contact',
      paragraphs: [
        `We may update these terms and will tell you in the app before important changes take effect. These terms are governed by the laws of Saskatchewan and Canada. Questions: ${contact}.`,
      ],
    },
  ],
};
