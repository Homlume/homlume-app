/**
 * Cost calculator maths. Pure functions, no React, so they are easy to check.
 *
 * Rules checked 17 December 2026 (see docs/lesson-sources.md and docs/calculator-rules.md):
 * - Minimum down payment: 5% of the first $500,000, 10% of the part from $500,000 to
 *   $1.5 million; 20% at $1.5 million or more (no mortgage insurance possible).
 * - Mortgage loan insurance premiums (CMHC, same for Sagen and Canada Guaranty):
 *   4.00% (5-9.99% down), 3.10% (10-14.99%), 2.80% (15-19.99%), none at 20%+.
 *   Plus 0.20% if the amortization is over 25 years (first-time buyers or new builds).
 * - Saskatchewan, Ontario and Quebec charge PST on the premium; it is paid in cash at closing.
 * - Canadian fixed-rate mortgages compound twice a year.
 * - Stress test: the higher of your rate + 2% or 5.25%.
 * - Closing costs: CMHC suggests 1.5% to 4% of the price.
 */

export const INSURED_PRICE_CAP = 1_500_000;
export const STRESS_FLOOR = 5.25;
/** Housing costs lenders usually expect to stay under (gross debt service). */
export const GDS_LIMIT = 0.39;

/** PST on mortgage insurance premiums, by province. */
export const premiumPst: Record<string, number> = {
  Saskatchewan: 0.06,
  Ontario: 0.08,
  Quebec: 0.09,
};

export function minimumDownPayment(price: number): number {
  if (price <= 0) return 0;
  if (price >= INSURED_PRICE_CAP) return price * 0.2;
  if (price <= 500_000) return price * 0.05;
  return 500_000 * 0.05 + (price - 500_000) * 0.1;
}

/** Premium rate (as a fraction of the loan) for a given down payment share. */
export function premiumRate(downShare: number, amortYears: number): number {
  let rate: number;
  if (downShare >= 0.2) return 0;
  else if (downShare >= 0.15) rate = 0.028;
  else if (downShare >= 0.1) rate = 0.031;
  else rate = 0.04;
  if (amortYears > 25) rate += 0.002;
  return rate;
}

/** Monthly payment for a Canadian fixed-rate mortgage (compounded twice a year). */
export function monthlyPayment(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  if (annualRatePct <= 0) return principal / n;
  const i = Math.pow(1 + annualRatePct / 100 / 2, 2 / 12) - 1;
  return (principal * i) / (1 - Math.pow(1 + i, -n));
}

export type CostInput = {
  price: number;
  down: number;
  ratePct: number;
  amortYears: 25 | 30;
  province: string;
  propertyTaxYear: number;
  heatMonth: number;
  condoMonth: number;
};

export type CostResult = {
  minDown: number;
  downShare: number;
  downTooLow: boolean;
  needsInsurance: boolean;
  premiumRate: number;
  premium: number;
  premiumTax: number;
  mortgage: number;
  payment: number;
  monthlyTotal: number;
  stressRatePct: number;
  stressPayment: number;
  incomeGuide: number;
  closingLow: number;
  closingHigh: number;
  cashLow: number;
  cashHigh: number;
  totalInterest: number;
};

export function calculateCosts(c: CostInput): CostResult {
  const price = Math.max(0, c.price);
  const down = Math.min(Math.max(0, c.down), price);
  const minDown = minimumDownPayment(price);
  const downShare = price > 0 ? down / price : 0;
  const downTooLow = price > 0 && down + 0.5 < minDown;
  const needsInsurance = price > 0 && downShare < 0.2;
  const pRate = needsInsurance ? premiumRate(downShare, c.amortYears) : 0;
  const base = price - down;
  const premium = base * pRate;
  const premiumTax = premium * (premiumPst[c.province] ?? 0);
  const mortgage = base + premium;
  const payment = monthlyPayment(mortgage, c.ratePct, c.amortYears);
  const tax = c.propertyTaxYear / 12;
  const monthlyTotal = payment + tax + c.heatMonth + c.condoMonth;
  const stressRatePct = Math.max(c.ratePct + 2, STRESS_FLOOR);
  const stressPayment = monthlyPayment(mortgage, stressRatePct, c.amortYears);
  const gdsMonthly = stressPayment + tax + c.heatMonth + c.condoMonth / 2;
  const incomeGuide = (gdsMonthly * 12) / GDS_LIMIT;
  const closingLow = price * 0.015;
  const closingHigh = price * 0.04;
  return {
    minDown,
    downShare,
    downTooLow,
    needsInsurance,
    premiumRate: pRate,
    premium,
    premiumTax,
    mortgage,
    payment,
    monthlyTotal,
    stressRatePct,
    stressPayment,
    incomeGuide,
    closingLow,
    closingHigh,
    cashLow: down + closingLow + premiumTax,
    cashHigh: down + closingHigh + premiumTax,
    totalInterest: payment * c.amortYears * 12 - mortgage,
  };
}

export function money(n: number): string {
  if (!Number.isFinite(n)) return '$0';
  return '$' + Math.round(n).toLocaleString('en-CA');
}

/** Turn what someone typed ("$350,000", "350 000") into a number. */
export function parseAmount(text: string): number {
  const n = Number(text.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/* ---------- Mortgage calculator ---------- */

export type Frequency =
  | 'monthly'
  | 'semi-monthly'
  | 'bi-weekly'
  | 'accelerated bi-weekly'
  | 'weekly'
  | 'accelerated weekly';

export const frequencies: { id: Frequency; label: string; perYear: number }[] = [
  { id: 'monthly', label: 'Monthly', perYear: 12 },
  { id: 'semi-monthly', label: 'Twice a month', perYear: 24 },
  { id: 'bi-weekly', label: 'Every 2 weeks', perYear: 26 },
  { id: 'accelerated bi-weekly', label: 'Every 2 weeks (faster)', perYear: 26 },
  { id: 'weekly', label: 'Weekly', perYear: 52 },
  { id: 'accelerated weekly', label: 'Weekly (faster)', perYear: 52 },
];

export type YearRow = {
  year: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
};

export type MortgagePlan = {
  payment: number;
  perYear: number;
  /** How long it really takes to pay off (accelerated payments finish early) */
  payoffYears: number;
  totalPaid: number;
  totalInterest: number;
  rows: YearRow[];
};

/**
 * Payment schedule for a Canadian fixed-rate mortgage (interest compounded twice a year).
 * "Accelerated" payments are the monthly payment split in 2 (or 4), paid every 2 weeks
 * (or every week): you make the equivalent of one extra monthly payment a year.
 */
export function mortgagePlan(
  principal: number,
  annualRatePct: number,
  years: number,
  freq: Frequency,
): MortgagePlan {
  const f = frequencies.find((x) => x.id === freq) ?? frequencies[0];
  const perYear = f.perYear;
  const empty = { payment: 0, perYear, payoffYears: 0, totalPaid: 0, totalInterest: 0, rows: [] };
  if (principal <= 0 || years <= 0) return empty;
  const i = annualRatePct > 0 ? Math.pow(1 + annualRatePct / 100 / 2, 2 / perYear) - 1 : 0;
  let payment: number;
  if (freq === 'accelerated bi-weekly')
    payment = monthlyPayment(principal, annualRatePct, years) / 2;
  else if (freq === 'accelerated weekly')
    payment = monthlyPayment(principal, annualRatePct, years) / 4;
  else {
    const n = years * perYear;
    payment = i === 0 ? principal / n : (principal * i) / (1 - Math.pow(1 + i, -n));
  }
  let balance = principal;
  let totalInterest = 0;
  let totalPaid = 0;
  let periods = 0;
  const rows: YearRow[] = [];
  let yPrincipal = 0;
  let yInterest = 0;
  while (balance > 0.005 && periods < years * perYear + perYear) {
    const interest = balance * i;
    const pay = Math.min(payment, balance + interest);
    balance = balance + interest - pay;
    totalInterest += interest;
    totalPaid += pay;
    yInterest += interest;
    yPrincipal += pay - interest;
    periods++;
    if (periods % perYear === 0 || balance <= 0.005) {
      rows.push({
        year: Math.ceil(periods / perYear),
        principalPaid: yPrincipal,
        interestPaid: yInterest,
        balance: Math.max(0, balance),
      });
      yPrincipal = 0;
      yInterest = 0;
    }
  }
  return { payment, perYear, payoffYears: periods / perYear, totalPaid, totalInterest, rows };
}
