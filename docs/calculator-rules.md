# Cost calculator: the rules it uses

Checked **17 December 2026**. Re-check every year, and whenever the federal budget or CMHC
announces changes. The maths lives in `src/lib/costs.ts`.

| Rule | Value used | Source |
| --- | --- | --- |
| Minimum down payment | 5% of the first $500,000; 10% of the part from $500,000 to $1.5 million; 20% at $1.5 million or more | [FCAC: How much you need for a down payment](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html) |
| Mortgage insurance price cap | Homes of $1.5 million or more can't be insured | Same as above; [Department of Finance, Sept 2024](https://www.canada.ca/en/department-finance/news/2024/09/the-boldest-mortgage-reforms-in-decades.html) |
| Insurance premiums (purchase, share of the loan) | 4.00% (5 to 9.99% down), 3.10% (10 to 14.99%), 2.80% (15 to 19.99%), none at 20%+ | [CMHC premium information](https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans) |
| Amortization over 25 years | Adds 0.20% to the premium; with less than 20% down, only for first-time buyers or new builds (since 15 Dec 2024) | CMHC page above; [Ratehub summary](https://www.ratehub.ca/cmhc-insurance-saskatchewan) |
| Sales tax on the premium | Saskatchewan 6%, Ontario 8%, Quebec 9%. Paid in cash at closing, can't be added to the loan | [nesto: PST on mortgage default insurance](https://www.nesto.ca/guides/provincial-sales-tax-pst-on-mortgage-default-insurance); CMHC page above |
| Monthly payment | Fixed rate, interest compounded twice a year (Canadian standard) | Interest Act; standard lender practice |
| Stress test | The higher of the rate + 2% or 5.25% | [OSFI minimum qualifying rate](https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages) (already in lesson 4) |
| Income guide | Housing costs (stress-test payment, property tax, heating, half of condo fees) under about 39% of gross income | [FCAC: Planning your housing budget](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/planning-housing-budget.html) (already in lesson 2) |
| Closing costs | 1.5% to 4% of the price | CMHC (already confirmed for lesson 3) |

**Not included on purpose:** lender rates (the person types their own; 4.5% is only an
example), land title fees by province, and first-time buyer tax credits. These are covered in the
lessons instead.

**For the lawyer:** the "Will a lender say yes?" card gives a rough income guide. Please confirm
the wording keeps it clearly educational.

Note: some sources found in December 2026 described the $1.5 million cap and 30-year rule as
"proposals". The government's own pages say both took effect 15 December 2024, which is what we
use.
