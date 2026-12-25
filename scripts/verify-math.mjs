#!/usr/bin/env node
/**
 * Automated Actuarial & Financial Math Verification Suite
 * Verifies every loan formula, accounting identity, month-by-month amortization schedule,
 * Hindi/Hinglish numeric parity, and episode prose assertion across all 30 loan options.
 */
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { pathToFileURL } from 'node:url'

const tmpOut = path.join(os.tmpdir(), `verify-math-bundle-${Date.now()}.mjs`)

await build({
  entryPoints: ['src/packs/index.ts', 'src/engine/loanMath.ts'],
  outdir: os.tmpdir(),
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
}).then(async () => {
  // Bundle a single entry wrapper
  await build({
    stdin: {
      contents: `
        export { AVAILABLE_PACKS } from './src/packs/index.ts';
        export { evaluateLoanOption, getBestProfitOption, calcMonthlyAmortizedPayment, getPackLang, formatMoney } from './src/engine/loanMath.ts';
      `,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    outfile: tmpOut,
    bundle: true,
    format: 'esm',
    platform: 'node',
  })
})

const mod = await import(pathToFileURL(tmpOut).href)
fs.unlinkSync(tmpOut)

const { AVAILABLE_PACKS, evaluateLoanOption, getBestProfitOption, getPackLang, formatMoney } = mod

let failures = 0
let assertions = 0

function assert(cond, msg) {
  assertions += 1
  if (!cond) {
    console.error(`❌ FAIL: ${msg}`)
    failures += 1
  }
}

/**
 * Independent month-by-month reducing-balance amortization reference (zero closed-form shortcuts).
 */
function independentFixedAmortization(P, aprPct, termMonths, earlyPayoffMonths) {
  const r = aprPct / 100 / 12
  const emi = r === 0 ? P / termMonths : (P * r * Math.pow(1 + r, termMonths)) / (Math.pow(1 + r, termMonths) - 1)
  let bal = P
  let intSum = 0
  const stopAt = earlyPayoffMonths && earlyPayoffMonths < termMonths ? earlyPayoffMonths : termMonths
  for (let m = 1; m <= stopAt; m++) {
    const intr = bal * r
    intSum += intr
    bal = bal + intr - emi
  }
  return { emi, intSum, remainingPrincipal: Math.max(0, bal) }
}

// 1. Check every pack & every option for strict accounting invariants + independent reference match
for (const pack of AVAILABLE_PACKS) {
  const lang = getPackLang(pack.id)
  for (const s of pack.scenarios) {
    for (const o of s.options) {
      const m = evaluateLoanOption(s.amountNeeded, o, lang)
      const tag = `[${pack.id} Ep${s.roundNumber} Opt ${o.code}]`

      // Invariant A: principal + totalProfit === totalRepaid
      assert(
        m.principal + m.totalProfit === m.totalRepaid,
        `${tag} principal (${m.principal}) + totalProfit (${m.totalProfit}) !== totalRepaid (${m.totalRepaid})`
      )

      // Invariant B: Exact sum of receipt breakdownLines === totalRepaid
      const sumBreakdown = m.breakdownLines.reduce((acc, l) => acc + l.value, 0)
      assert(
        sumBreakdown === m.totalRepaid,
        `${tag} sum of breakdownLines (${sumBreakdown}) !== totalRepaid (${m.totalRepaid})`
      )

      // Invariant C: All receipt line values are non-negative integers
      for (const l of m.breakdownLines) {
        assert(
          Number.isInteger(l.value) && l.value >= 0,
          `${tag} non-integer or negative receipt line "${l.label}": ${l.value}`
        )
      }

      // Invariant D: Independent month-by-month simulation check for fixed loans
      if (o.structure.kind === 'fixed') {
        const effP = o.structure.principalOverride ?? s.amountNeeded
        const ref = independentFixedAmortization(
          effP,
          o.structure.apr,
          o.structure.termMonths,
          o.structure.earlyPayoffMonths
        )
        const addon = o.structure.monthlyAddonFee ?? 0
        assert(
          m.headlineMonthlyPayment === Math.round(ref.emi + addon),
          `${tag} headline EMI (${m.headlineMonthlyPayment}) !== independent ref (${Math.round(ref.emi + addon)})`
        )
        const origFee = Math.round(effP * ((o.structure.originationFeePct ?? 0) / 100))
        const flatAddon = Math.round(o.structure.flatUpfrontAddon ?? 0)
        const monthsUsed =
          o.structure.earlyPayoffMonths && o.structure.earlyPayoffMonths < o.structure.termMonths
            ? o.structure.earlyPayoffMonths
            : o.structure.termMonths
        const addonTotal = Math.round(addon * monthsUsed)
        const forePenalty =
          o.structure.earlyPayoffMonths && o.structure.earlyPayoffMonths < o.structure.termMonths
            ? Math.round(o.structure.prepaymentPenalty ?? 0) +
              Math.round(ref.remainingPrincipal * ((o.structure.prepaymentPenaltyPct ?? 0) / 100))
            : 0
        const expectedProfit = Math.round(ref.intSum) + origFee + flatAddon + addonTotal + forePenalty
        assert(
          m.totalProfit === expectedProfit,
          `${tag} totalProfit (${m.totalProfit}) !== independent month-by-month ref (${expectedProfit})`
        )
      }
    }
  }
}

// 2. Check 100% numeric parity between Hindi and Hinglish packs + zero Devanagari leakage in Hinglish
const [hiPack, hinglishPack] = AVAILABLE_PACKS
assert(hiPack.scenarios.length === 10, 'Hindi pack must have 10 scenarios')
assert(hinglishPack.scenarios.length === 10, 'Hinglish pack must have 10 scenarios')

const hinglishSrc = fs.readFileSync('src/packs/indiaJhatpatHinglishPack.ts', 'utf8')
assert(!/[\u0900-\u097F]/.test(hinglishSrc), 'Hinglish pack contains Devanagari characters')

for (let i = 0; i < hiPack.scenarios.length; i++) {
  const sHi = hiPack.scenarios[i]
  const sEn = hinglishPack.scenarios[i]
  const bestHi = getBestProfitOption(sHi.amountNeeded, sHi.options, 'hi')
  const bestEn = getBestProfitOption(sEn.amountNeeded, sEn.options, 'hinglish')
  assert(bestHi.option.code === bestEn.option.code, `Ep ${i + 1} winner mismatch between Hindi and Hinglish`)

  for (let j = 0; j < 3; j++) {
    const mHi = evaluateLoanOption(sHi.amountNeeded, sHi.options[j], 'hi')
    const mEn = evaluateLoanOption(sEn.amountNeeded, sEn.options[j], 'hinglish')
    assert(mHi.totalRepaid === mEn.totalRepaid, `Ep ${i + 1} Opt ${j} totalRepaid parity mismatch`)
    assert(mHi.totalProfit === mEn.totalProfit, `Ep ${i + 1} Opt ${j} totalProfit parity mismatch`)
    assert(
      mHi.headlineMonthlyPayment === mEn.headlineMonthlyPayment,
      `Ep ${i + 1} Opt ${j} headlineMonthlyPayment parity mismatch`
    )
  }
}

// 3. Domain-Specific Financial Truth Assertions (Apples-to-Apples Checks)
// Ep 1: Direct 14% loan on ₹74k cash price MUST cost strictly less in totalRepaid than "0% No-Cost EMI"
const ep1 = hiPack.scenarios[0]
const ep1OptA = evaluateLoanOption(ep1.amountNeeded, ep1.options[0], 'hi')
const ep1OptB = evaluateLoanOption(ep1.amountNeeded, ep1.options[1], 'hi')
const ep1OptC = evaluateLoanOption(ep1.amountNeeded, ep1.options[2], 'hi')
assert(
  ep1OptA.principal === 74000 && ep1OptB.principal === 74000 && ep1OptC.principal === 74000,
  'Ep 1 all 3 options must compare from the same ₹74,000 net cash price baseline'
)
assert(
  ep1OptA.totalRepaid < ep1OptC.totalRepaid && ep1OptC.totalRepaid < ep1OptB.totalRepaid,
  `Ep 1 totalRepaid ordering broken: A(${ep1OptA.totalRepaid}) < C(${ep1OptC.totalRepaid}) < B(${ep1OptB.totalRepaid})`
)

// Ep 2: 10% Flat Rate MUST cost strictly more than 16% Reducing Rate
const ep2 = hiPack.scenarios[1]
const ep2Flat = evaluateLoanOption(ep2.amountNeeded, ep2.options[0], 'hi')
const ep2Red16 = evaluateLoanOption(ep2.amountNeeded, ep2.options[1], 'hi')
assert(ep2Flat.totalRepaid > ep2Red16.totalRepaid, 'Ep 2 10% Flat must exceed 16% Reducing')

// Ep 10: Offer C must have LOWER monthly EMI than Offer B, yet >2x total extra cost!
const ep10 = hiPack.scenarios[9]
const ep10B = evaluateLoanOption(ep10.amountNeeded, ep10.options[1], 'hi')
const ep10C = evaluateLoanOption(ep10.amountNeeded, ep10.options[2], 'hi')
assert(
  ep10C.headlineMonthlyPayment < ep10B.headlineMonthlyPayment && ep10C.totalProfit > 2 * ep10B.totalProfit,
  'Ep 10 Offer C must have lower EMI than B while extracting >2x extra cost'
)

// 4. Key Prose Figure Verification (ensures formatted rupee strings quoted in reactions/scripts match engine!)
const expectedFormattedChecks = [
  { ep: 1, opt: 0, field: 'bossReaction', mustInclude: formatMoney(ep1OptA.totalProfit, hiPack.currency) },
  { ep: 1, opt: 1, field: 'bossReaction', mustInclude: formatMoney(ep1OptB.totalProfit, hiPack.currency) },
  { ep: 1, opt: 2, field: 'bossReaction', mustInclude: formatMoney(ep1OptC.totalProfit, hiPack.currency) },
  { ep: 4, opt: 0, field: 'bossReaction', mustInclude: '₹91,449' },
  { ep: 4, opt: 0, field: 'outcomeExplanation', mustInclude: '₹1,31,449' },
  { ep: 7, opt: 0, field: 'bossReaction', mustInclude: '₹40,151' },
  { ep: 7, opt: 1, field: 'bossReaction', mustInclude: '₹14,549' },
  { ep: 7, opt: 2, field: 'bossReaction', mustInclude: '₹18,250' },
  { ep: 8, opt: 2, field: 'bossReaction', mustInclude: '₹2,340' },
  { ep: 9, opt: 1, field: 'bossReaction', mustInclude: '₹33,000' },
  { ep: 10, opt: 0, field: 'bossReaction', mustInclude: '₹79,207' },
  { ep: 10, opt: 2, field: 'bossReaction', mustInclude: '₹2,36,890' },
]

for (const chk of expectedFormattedChecks) {
  for (const pack of [hiPack, hinglishPack]) {
    const text = pack.scenarios[chk.ep - 1].options[chk.opt][chk.field]
    assert(
      text.includes(chk.mustInclude),
      `[${pack.id} Ep${chk.ep} Opt${chk.opt} ${chk.field}] missing expected figure ${chk.mustInclude} in: ${text}`
    )
  }
}

if (failures > 0) {
  console.error(`\n❌ Math verification failed with ${failures} error(s) out of ${assertions} checks.`)
  process.exit(1)
}

console.log(`✓ All ${assertions} actuarial, receipt-sum, month-by-month amortization, parity, and prose-figure checks PASSED!`)
