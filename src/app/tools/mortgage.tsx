/**
 * Mortgage calculator: the payment, how often you pay, total interest and how the
 * balance goes down year by year. Maths: mortgagePlan() in src/lib/costs.ts.
 * The cost calculator covers the whole budget and closing cash; this one is about the loan.
 * The interest rate is typed in by the person; we never show lenders' rates (v1 rule).
 */
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { TextField } from '@/components/ui/TextField';
import { NOT_ADVICE } from '@/data/lessons';
import {
  frequencies,
  money,
  mortgagePlan,
  parseAmount,
  premiumRate,
  type Frequency,
} from '@/lib/costs';
import { colors, fonts, radius, type } from '@/theme';

const amortOptions = [15, 20, 25, 30];
const KEY_YEARS = [1, 5, 10, 15, 20, 25, 30];

export default function MortgageCalculatorScreen() {
  const [price, setPrice] = useState('350,000');
  const [down, setDown] = useState('35,000');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState(25);
  const [freq, setFreq] = useState<Frequency>('monthly');
  const [showAll, setShowAll] = useState(false);

  const ratePct = rate.trim() === '' ? 4.5 : parseAmount(rate);
  const priceNum = parseAmount(price);
  const downNum = Math.min(parseAmount(down), priceNum);
  const share = priceNum > 0 ? downNum / priceNum : 0;
  const insured = priceNum > 0 && share < 0.2;
  const premium = insured ? (priceNum - downNum) * premiumRate(share, years) : 0;
  const loan = Math.max(0, priceNum - downNum) + premium;

  const plan = useMemo(
    () => mortgagePlan(loan, ratePct, years, freq),
    [loan, ratePct, years, freq],
  );
  const freqLabel = frequencies.find((f) => f.id === freq)?.label.toLowerCase() ?? '';
  const after5 = plan.rows.find((r) => r.year === 5);
  const rows = showAll ? plan.rows : plan.rows.filter((r) => KEY_YEARS.includes(r.year));
  const early = plan.payoffYears < years - 0.05;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <BackLink
          label="Tools"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/tools'))}
        />
        <Text style={[type.h1, { color: colors.navy }]}>Mortgage calculator</Text>
        <Text style={[type.body, { color: colors.mutedText }]}>
          See your mortgage payment, how much interest you would pay, and how your loan goes down
          over time. Nothing you type here is saved.
        </Text>

        <Card style={styles.form}>
          <TextField
            label="Home price ($)"
            value={price}
            onChangeText={setPrice}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <TextField
            label="Down payment ($)"
            value={down}
            onChangeText={setDown}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <TextField
            label="Interest rate (%)"
            value={rate}
            onChangeText={setRate}
            placeholder="4.5 (example)"
            keyboardType="decimal-pad"
            inputMode="decimal"
          />
          <Text style={[type.caption, { color: colors.mutedText }]}>
            {rate.trim() === ''
              ? 'Using 4.5% as an example. Ask a lender or broker for your own rate.'
              : 'Ask a lender or broker for your own rate.'}
          </Text>

          <Text style={[type.label, { color: colors.navy }]}>Years to pay it off</Text>
          <View style={styles.chips}>
            {amortOptions.map((y) => (
              <Chip
                key={y}
                label={`${y} years`}
                selected={years === y}
                onPress={() => setYears(y)}
              />
            ))}
          </View>
          {insured && years > 25 ? (
            <Text style={[type.caption, { color: colors.mutedText }]}>
              With less than 20% down, 30 years is only for first-time buyers or new builds.
            </Text>
          ) : null}

          <Text style={[type.label, { color: colors.navy }]}>How often you pay</Text>
          <View style={styles.chips}>
            {frequencies.map((f) => (
              <Chip
                key={f.id}
                label={f.label}
                selected={freq === f.id}
                onPress={() => setFreq(f.id)}
              />
            ))}
          </View>
        </Card>

        <View style={styles.hero}>
          <Text style={[type.label, { color: colors.yellow }]}>YOUR PAYMENT</Text>
          <Text style={styles.heroNumber}>{money(plan.payment)}</Text>
          <Text style={[type.bodySmall, { color: colors.white }]}>
            Paid {freqLabel} on a {money(loan)} mortgage at {ratePct}%
          </Text>
        </View>

        <Card style={{ gap: 2 }}>
          <Row label="Mortgage amount" value={money(loan)} />
          {insured ? (
            <Row label="Includes mortgage insurance (under 20% down)" value={money(premium)} />
          ) : null}
          <Row label="Total interest" value={money(plan.totalInterest)} />
          <Row label="Total you pay back" value={money(plan.totalPaid)} strong />
          <Row
            label="Paid off in"
            value={`${plan.payoffYears.toFixed(1).replace(/\.0$/, '')} years`}
            strong
          />
        </Card>

        {early ? (
          <View style={styles.tip}>
            <Text style={[type.label, { color: colors.navy }]}>Faster payments save money</Text>
            <Text style={[type.bodySmall, { color: colors.navy }]}>
              Paying this way adds about one extra monthly payment a year, so you would be done in
              about {plan.payoffYears.toFixed(1)} years instead of {years}.
            </Text>
          </View>
        ) : null}

        {after5 ? (
          <Card style={{ gap: 6 }}>
            <Text style={[type.h3, { color: colors.navy }]}>After 5 years</Text>
            <Text style={[type.bodySmall, { color: colors.navy }]}>
              Many mortgages are signed for a 5-year term, then renewed at a new rate. After 5 years
              you would still owe about{' '}
              <Text style={{ fontFamily: fonts.bodyBold }}>{money(after5.balance)}</Text>.
            </Text>
          </Card>
        ) : null}

        <Card style={{ gap: 4 }}>
          <Text style={[type.h3, { color: colors.navy, marginBottom: 6 }]}>Year by year</Text>
          <View style={[styles.tr, styles.th]}>
            <Text style={[styles.cell, styles.yearCell, styles.head]}>Year</Text>
            <Text style={[styles.cell, styles.head]}>Paid off</Text>
            <Text style={[styles.cell, styles.head]}>Interest</Text>
            <Text style={[styles.cell, styles.head]}>Still owed</Text>
          </View>
          {rows.map((r) => (
            <View key={r.year} style={styles.tr}>
              <Text style={[styles.cell, styles.yearCell]}>{r.year}</Text>
              <Text style={styles.cell}>{money(r.principalPaid)}</Text>
              <Text style={styles.cell}>{money(r.interestPaid)}</Text>
              <Text style={styles.cell}>{money(r.balance)}</Text>
            </View>
          ))}
          <Button
            label={showAll ? 'Show fewer years' : 'Show every year'}
            variant="secondary"
            onPress={() => setShowAll((v) => !v)}
            style={{ marginTop: 10 }}
          />
        </Card>

        <Text style={[type.caption, { color: colors.mutedText }]}>
          Fixed rate, interest worked out twice a year (the Canadian standard). A rough guide only:
          your lender gives the real numbers. To see your whole monthly budget and the cash you need
          on closing day, use the cost calculator. {NOT_ADVICE}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[type.bodySmall, { color: colors.navy, flex: 1 }]}>{label}</Text>
      <Text
        style={[
          type.bodySmall,
          { color: colors.navy, fontFamily: strong ? fonts.bodyBold : fonts.bodyMedium },
        ]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  form: { gap: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hero: { backgroundColor: colors.navy, borderRadius: radius.card, padding: 18, gap: 6 },
  heroNumber: { fontFamily: fonts.heading, fontSize: 36, lineHeight: 42, color: colors.white },
  row: { flexDirection: 'row', gap: 12, paddingVertical: 6 },
  tip: { backgroundColor: colors.yellow, borderRadius: radius.card, padding: 16, gap: 4 },
  tr: {
    flexDirection: 'row',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral,
  },
  th: { borderBottomColor: colors.border },
  cell: { flex: 1, textAlign: 'right', ...type.caption, fontSize: 12, color: colors.navy },
  yearCell: { flex: 0.5, textAlign: 'left' },
  head: { fontFamily: fonts.bodyBold, color: colors.mutedText },
});
