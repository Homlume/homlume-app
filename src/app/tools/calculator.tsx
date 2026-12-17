/**
 * Cost calculator. All maths and the rules behind it: src/lib/costs.ts.
 * Nothing typed here is saved or sent anywhere.
 * The interest rate is one the person types in; we never show lenders' rates (v1 rule).
 */
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProvincePicker } from '@/components/ProvincePicker';
import { BackLink } from '@/components/ui/BackLink';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Notice } from '@/components/ui/Notice';
import { TextField } from '@/components/ui/TextField';
import { NOT_ADVICE } from '@/data/lessons';
import { calculateCosts, money, parseAmount, premiumPst } from '@/lib/costs';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius, type } from '@/theme';

const pct = (n: number, digits = 2) => `${(n * 100).toFixed(digits).replace(/\.?0+$/, '')}%`;

export default function CalculatorScreen() {
  const p = useProgress();
  const [price, setPrice] = useState('350,000');
  const [down, setDown] = useState('17,500');
  const [rate, setRate] = useState('');
  const [amort, setAmort] = useState<25 | 30>(25);
  const [province, setProvince] = useState(p.province || 'Saskatchewan');
  const [tax, setTax] = useState('3,600');
  const [heat, setHeat] = useState('150');
  const [condo, setCondo] = useState('0');

  const ratePct = rate.trim() === '' ? 4.5 : parseAmount(rate);
  const r = useMemo(
    () =>
      calculateCosts({
        price: parseAmount(price),
        down: parseAmount(down),
        ratePct,
        amortYears: amort,
        province,
        propertyTaxYear: parseAmount(tax),
        heatMonth: parseAmount(heat),
        condoMonth: parseAmount(condo),
      }),
    [price, down, ratePct, amort, province, tax, heat, condo],
  );
  const priceNum = parseAmount(price);
  const pstRate = premiumPst[province];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <BackLink
          label="Tools"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/tools'))}
        />
        <Text style={[type.h1, { color: colors.navy }]}>Cost calculator</Text>
        <Text style={[type.body, { color: colors.mutedText }]}>
          Try different numbers to see what a home could really cost. Nothing you type here is
          saved.
        </Text>

        <Card style={styles.form}>
          <Text style={[type.h3, { color: colors.navy }]}>The home</Text>
          <TextField
            label="Home price ($)"
            value={price}
            onChangeText={setPrice}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <TextField
            label="Your down payment ($)"
            value={down}
            onChangeText={setDown}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <Text style={[type.caption, { color: colors.mutedText }]}>
            Minimum for this price: {money(r.minDown)}
            {priceNum > 0 ? ` (you have ${pct(r.downShare, 1)})` : ''}
          </Text>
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
          <Text style={[type.label, { color: colors.navy }]}>
            Years to pay it off (amortization)
          </Text>
          <View style={styles.chips}>
            <Chip label="25 years" selected={amort === 25} onPress={() => setAmort(25)} />
            <Chip label="30 years" selected={amort === 30} onPress={() => setAmort(30)} />
          </View>
          {amort === 30 && r.needsInsurance ? (
            <Text style={[type.caption, { color: colors.mutedText }]}>
              With less than 20% down, 30 years is only for first-time buyers or new builds.
            </Text>
          ) : null}
          <ProvincePicker value={province} onChange={setProvince} />
        </Card>

        <Card style={styles.form}>
          <Text style={[type.h3, { color: colors.navy }]}>Running costs</Text>
          <TextField
            label="Property tax per year ($)"
            value={tax}
            onChangeText={setTax}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <TextField
            label="Heating per month ($)"
            value={heat}
            onChangeText={setHeat}
            keyboardType="number-pad"
            inputMode="numeric"
          />
          <TextField
            label="Condo fees per month ($)"
            value={condo}
            onChangeText={setCondo}
            keyboardType="number-pad"
            inputMode="numeric"
          />
        </Card>

        {r.downTooLow ? (
          <Notice
            tone="error"
            title="Down payment too low"
            text={`For a ${money(priceNum)} home you need at least ${money(r.minDown)} down.`}
          />
        ) : null}

        <View style={styles.hero}>
          <Text style={[type.label, { color: colors.yellow }]}>ABOUT EACH MONTH</Text>
          <Text style={styles.heroNumber}>{money(r.monthlyTotal)}</Text>
          <Text style={[type.bodySmall, { color: colors.white }]}>
            Mortgage {money(r.payment)} + property tax {money(parseAmount(tax) / 12)} + heating{' '}
            {money(parseAmount(heat))}
            {parseAmount(condo) > 0 ? ` + condo fees ${money(parseAmount(condo))}` : ''}
          </Text>
        </View>

        <Card style={{ gap: 2 }}>
          <Text style={[type.h3, { color: colors.navy, marginBottom: 6 }]}>Your mortgage</Text>
          <Row label="Home price" value={money(priceNum)} />
          <Row label="Down payment" value={`− ${money(parseAmount(down))}`} />
          {r.needsInsurance ? (
            <Row
              label={`Mortgage insurance (${pct(r.premiumRate)}), added to the loan`}
              value={`+ ${money(r.premium)}`}
            />
          ) : (
            <Row label="Mortgage insurance" value="Not needed (20% or more down)" />
          )}
          <Row label="Total mortgage" value={money(r.mortgage)} strong />
          <Row
            label={`Interest over ${amort} years at ${ratePct}%`}
            value={money(r.totalInterest)}
          />
        </Card>

        <Card style={{ gap: 2 }}>
          <Text style={[type.h3, { color: colors.navy, marginBottom: 6 }]}>
            Cash you need for closing day
          </Text>
          <Row label="Down payment" value={money(parseAmount(down))} />
          <Row
            label="Closing costs (about 1.5% to 4%)"
            value={`${money(r.closingLow)} to ${money(r.closingHigh)}`}
          />
          {r.premiumTax > 0 && pstRate ? (
            <Row
              label={`${province} sales tax on mortgage insurance (${pct(pstRate)}), cannot go on the loan`}
              value={money(r.premiumTax)}
            />
          ) : null}
          <Row label="Total" value={`${money(r.cashLow)} to ${money(r.cashHigh)}`} strong />
        </Card>

        <Card style={{ gap: 8 }}>
          <Text style={[type.h3, { color: colors.navy }]}>Will a lender say yes?</Text>
          <Text style={[type.bodySmall, { color: colors.navy }]}>
            Lenders test you at {r.stressRatePct.toFixed(2)}% (your rate + 2%, or 5.25% if that is
            higher). At that rate the mortgage would be {money(r.stressPayment)} a month.
          </Text>
          <Text style={[type.bodySmall, { color: colors.navy }]}>
            To keep housing costs under about 39% of income, lenders would usually look for a
            household income of at least{' '}
            <Text style={{ fontFamily: fonts.bodyBold }}>{money(r.incomeGuide)}</Text> a year before
            tax. Other debts, like car loans, lower what you can borrow.
          </Text>
        </Card>

        <Text style={[type.caption, { color: colors.mutedText }]}>
          A rough guide only. Your lender, lawyer and insurer will give you the real numbers. Rules
          checked 17 December 2026. {NOT_ADVICE}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={[styles.row, strong && styles.rowStrong]}>
      <Text style={[type.bodySmall, { color: colors.navy, flex: 1 }]}>{label}</Text>
      <Text
        style={[
          type.bodySmall,
          styles.value,
          { fontFamily: strong ? fonts.bodyBold : fonts.bodyMedium },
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
  chips: { flexDirection: 'row', gap: 8 },
  hero: { backgroundColor: colors.navy, borderRadius: radius.card, padding: 18, gap: 6 },
  heroNumber: { fontFamily: fonts.heading, fontSize: 36, lineHeight: 42, color: colors.white },
  row: { flexDirection: 'row', gap: 12, paddingVertical: 6, alignItems: 'flex-start' },
  rowStrong: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: 4, paddingTop: 10 },
  value: { color: colors.navy, textAlign: 'right', maxWidth: '50%' },
});
