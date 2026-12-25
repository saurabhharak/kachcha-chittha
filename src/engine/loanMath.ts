import type { ComputedLoanMetrics, CurrencyFormat, LangCode, LoanOption } from '../types/game'

export function getPackLang(packId: string): LangCode {
  if (packId === 'india-jhatpat-hi') return 'hi'
  if (packId === 'india-jhatpat-hinglish') return 'hinglish'
  return 'en'
}

/**
 * Standard monthly payment for a fixed-rate (reducing balance) amortized loan.
 */
export function calcMonthlyAmortizedPayment(
  principal: number,
  annualRatePct: number,
  months: number
): number {
  if (months <= 0) return principal
  const r = annualRatePct / 100 / 12
  if (r === 0) return principal / months
  const factor = Math.pow(1 + r, months)
  return (principal * (r * factor)) / (factor - 1)
}

/**
 * Computes remaining principal balance after `k` monthly payments.
 */
function calcRemainingBalance(
  principal: number,
  annualRatePct: number,
  totalMonths: number,
  monthsPaid: number
): number {
  const r = annualRatePct / 100 / 12
  if (r === 0) return Math.max(0, principal * (1 - monthsPaid / totalMonths))
  const factorN = Math.pow(1 + r, totalMonths)
  const factorK = Math.pow(1 + r, monthsPaid)
  return principal * ((factorN - factorK) / (factorN - 1))
}

function t(lang: LangCode, hi: string, hinglish: string, en: string): string {
  if (lang === 'hi') return hi
  if (lang === 'hinglish') return hinglish
  return en
}

/**
 * Exact financial math engine for US & Indian loan structures.
 * Zero double-counting: every totalRepaid = metrics.principal + metrics.totalProfit.
 */
export function evaluateLoanOption(
  principal: number,
  option: LoanOption,
  lang: LangCode = 'en'
): ComputedLoanMetrics {
  const s = option.structure

  switch (s.kind) {
    case 'fixed': {
      const effectivePrincipal = s.principalOverride ?? principal
      const hasCashDiscountBase =
        s.principalOverride !== undefined && s.principalOverride < principal
      const baseLabel = hasCashDiscountBase
        ? t(
            lang,
            'असली कैश कीमत (छूट के बाद)',
            'Asli Cash Price (Discount ke baad)',
            'Cash Price (After Discount)'
          )
        : undefined

      const monthlyBase = calcMonthlyAmortizedPayment(effectivePrincipal, s.apr, s.termMonths)
      const addon = s.monthlyAddonFee ?? 0
      const originationFee = Math.round(
        effectivePrincipal * ((s.originationFeePct ?? 0) / 100)
      )
      const flatUpfrontAddon = Math.round(s.flatUpfrontAddon ?? 0)

      if (s.earlyPayoffMonths && s.earlyPayoffMonths < s.termMonths) {
        const monthsPaid = s.earlyPayoffMonths
        const paymentsMade = monthlyBase * monthsPaid
        const addonTotal = Math.round(addon * monthsPaid)
        const remainingPrincipal = calcRemainingBalance(
          effectivePrincipal,
          s.apr,
          s.termMonths,
          monthsPaid
        )
        const flatPenalty = Math.round(s.prepaymentPenalty ?? 0)
        const pctPenalty = Math.round(
          remainingPrincipal * ((s.prepaymentPenaltyPct ?? 0) / 100)
        )
        const totalPenalty = flatPenalty + pctPenalty
        const roundedInterest = Math.round(
          Math.max(0, paymentsMade - (effectivePrincipal - remainingPrincipal))
        )
        // Strict integer sum of rounded line items guarantees zero ₹1 receipt drift
        const totalProfit =
          roundedInterest + originationFee + flatUpfrontAddon + totalPenalty + addonTotal
        const totalRepaid = effectivePrincipal + totalProfit

        const breakdownLines: ComputedLoanMetrics['breakdownLines'] = [
          {
            label:
              baseLabel ??
              t(lang, 'मूलधन (लोन राशि)', 'Mool Dhan (Loan Amount)', 'Principal Borrowed'),
            value: effectivePrincipal,
          },
          {
            label: t(
              lang,
              `ब्याज (${monthsPaid} माह तक)`,
              `Byaaj (${monthsPaid} mahine tak)`,
              `Interest (${monthsPaid} mo before payoff)`
            ),
            value: roundedInterest,
          },
        ]
        if (originationFee > 0) {
          breakdownLines.push({
            label: t(
              lang,
              `प्रोसेसिंग फीस (${s.originationFeePct}%)`,
              `Processing Fee (${s.originationFeePct}%)`,
              `Upfront Origination Fee (${s.originationFeePct}%)`
            ),
            value: originationFee,
            highlight: true,
          })
        }
        if (flatUpfrontAddon > 0) {
          breakdownLines.push({
            label: t(lang, 'जबरन जुड़ा बीमा चार्ज', 'Jabran Loan Insurance', 'Mandatory Bundled Insurance'),
            value: flatUpfrontAddon,
            highlight: true,
          })
        }
        if (totalPenalty > 0) {
          breakdownLines.push({
            label: t(lang, 'फोरक्लोज़र / जल्दी बंद पेनल्टी', 'Foreclosure / Early Close Penalty', 'Early Payoff Penalty'),
            value: totalPenalty,
            highlight: true,
          })
        }
        if (addonTotal > 0) {
          breakdownLines.push({
            label: t(lang, 'मासिक ऐड-ऑन चार्ज', 'Monthly Add-On Charges', 'Add-On Protection Fees'),
            value: addonTotal,
            highlight: true,
          })
        }

        return {
          principal: effectivePrincipal,
          effectiveBaseLabel: baseLabel,
          headlineMonthlyPayment: Math.round(monthlyBase + addon),
          totalRepaid,
          totalProfit,
          effectiveTotalMultiplier: totalRepaid / effectivePrincipal,
          breakdownLines,
        }
      }

      const totalScheduledPayments = monthlyBase * s.termMonths
      const totalInterest = Math.round(totalScheduledPayments - effectivePrincipal)
      const totalAddon = Math.round(addon * s.termMonths)
      const totalProfit = totalInterest + originationFee + flatUpfrontAddon + totalAddon
      const totalRepaid = effectivePrincipal + totalProfit

      const breakdownLines: ComputedLoanMetrics['breakdownLines'] = [
        {
          label:
            baseLabel ??
            t(lang, 'मूलधन (लोन राशि)', 'Mool Dhan (Principal)', 'Principal Borrowed'),
          value: effectivePrincipal,
        },
        {
          label: t(
            lang,
            `कुल ब्याज (${s.termMonths} माह @ ${s.apr}%)`,
            `Kul Byaaj (${s.termMonths} mo @ ${s.apr}%)`,
            `Total Interest (${s.termMonths} mo @ ${s.apr}%)`
          ),
          value: totalInterest,
        },
      ]
      if (originationFee > 0) {
        breakdownLines.push({
          label: t(
            lang,
            `प्रोसेसिंग फीस (${s.originationFeePct}%)`,
            `Processing Fee (${s.originationFeePct}%)`,
            `Upfront Origination Fee (${s.originationFeePct}%)`
          ),
          value: originationFee,
          highlight: true,
        })
      }
      if (flatUpfrontAddon > 0) {
        breakdownLines.push({
          label: t(lang, 'जबरन लोन बीमा', 'Jabran Loan Insurance', 'Mandatory Bundled Insurance'),
          value: flatUpfrontAddon,
          highlight: true,
        })
      }
      if (totalAddon > 0) {
        breakdownLines.push({
          label: t(
            lang,
            `मासिक ऐड-ऑन चार्ज (${s.termMonths} माह)`,
            `Monthly Add-On Fees (${s.termMonths} mo)`,
            `Junk Add-On Fees (${s.termMonths} mo)`
          ),
          value: totalAddon,
          highlight: true,
        })
      }

      return {
        principal: effectivePrincipal,
        effectiveBaseLabel: baseLabel,
        headlineMonthlyPayment: Math.round(monthlyBase + addon),
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / effectivePrincipal,
        breakdownLines,
      }
    }

    case 'flat_rate': {
      const years = s.termMonths / 12
      const totalInterest = Math.round(principal * (s.flatAnnualRate / 100) * years)
      const processingFee = s.processingFee ?? 0
      const totalProfit = totalInterest + processingFee
      const totalRepaid = principal + totalProfit
      const monthlyEmi = Math.round((principal + totalInterest) / s.termMonths)

      const breakdownLines: ComputedLoanMetrics['breakdownLines'] = [
        { label: t(lang, 'मूलधन (बाइक लोन)', 'Mool Dhan (Bike Loan)', 'Principal Borrowed'), value: principal },
        {
          label: t(
            lang,
            `Flat ब्याज (${s.flatAnnualRate}% × ${years} साल पूरे मूलधन पर!)`,
            `Flat Byaaj (${s.flatAnnualRate}% × ${years} yrs full amount pe!)`,
            `Flat Interest (${s.flatAnnualRate}% × ${years} yrs on full amount!)`
          ),
          value: totalInterest,
          highlight: true,
        },
      ]
      if (processingFee > 0) {
        breakdownLines.push({
          label: t(lang, 'फाइल और प्रोसेसिंग चार्ज', 'File & Processing Charge', 'Processing & File Charges'),
          value: processingFee,
          highlight: true,
        })
      }

      return {
        principal,
        headlineMonthlyPayment: monthlyEmi,
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines,
      }
    }

    case 'no_cost_emi': {
      // Exact Indian bank subvention PV formula — zero double-counting!
      // Cash price = principal - lostCashDiscount (e.g. ₹74,000)
      // Actual cash paid on No-Cost EMI = principal (EMIs) + processingFee + GST on fee + GST on subvention interest
      // Real extra cost over paying cash = actualCashPaid - cashPrice = lostCashDiscount + fee + GSTs
      const cashPrice = Math.max(1, principal - s.lostCashDiscount)
      const monthlyEmiExact = principal / s.termMonths
      const r = s.builtInInterestRatePct / 100 / 12
      const pvSubvention =
        r === 0
          ? principal
          : monthlyEmiExact * ((1 - Math.pow(1 + r, -s.termMonths)) / r)
      const builtInInterest = Math.max(0, principal - pvSubvention)
      const gstOnInterest = Math.round(builtInInterest * (s.gstPct / 100))
      const gstOnProcessing = Math.round(s.processingFee * (s.gstPct / 100))
      const feePlusGst = s.processingFee + gstOnProcessing

      const totalHiddenExtra = s.lostCashDiscount + feePlusGst + gstOnInterest
      const actualCashOutflow = cashPrice + totalHiddenExtra // = principal + feePlusGst + gstOnInterest
      const monthlyHeadline = Math.round(monthlyEmiExact)

      return {
        principal: cashPrice,
        effectiveBaseLabel: t(lang, 'असली कैश कीमत (छूट के बाद)', 'Asli Cash Price (Discount ke baad)', 'Cash Price (After Discount)'),
        headlineMonthlyPayment: monthlyHeadline,
        totalRepaid: actualCashOutflow,
        totalProfit: totalHiddenExtra,
        effectiveTotalMultiplier: actualCashOutflow / cashPrice,
        breakdownLines: [
          {
            label: t(lang, 'असली कैश कीमत (छूट के बाद)', 'Asli Cash Price (After Discount)', 'Cash Price (After Discount)'),
            value: cashPrice,
          },
          {
            label: t(lang, 'खोया हुआ कैश डिस्काउंट', 'Khoya Hua Cash Discount', 'Forfeited Cash Discount'),
            value: s.lostCashDiscount,
            highlight: true,
          },
          {
            label: t(
              lang,
              `प्रोसेसिंग फीस + ${s.gstPct}% GST`,
              `Processing Fee + ${s.gstPct}% GST`,
              `Processing Fee + ${s.gstPct}% GST`
            ),
            value: feePlusGst,
            highlight: true,
          },
          {
            label: t(
              lang,
              `अंदरूनी ब्याज पर ${s.gstPct}% GST`,
              `Built-in Byaaj par ${s.gstPct}% GST`,
              `${s.gstPct}% GST on Built-in Interest`
            ),
            value: gstOnInterest,
            highlight: true,
          },
        ],
      }
    }

    case 'loan_app_7day': {
      // Zero double-counting:
      // Approved face value = ₹10,000, upfront cut = ₹2,500 -> Cash actually disbursed = ₹7,500.
      // Borrower pays back ₹10,000 face value + ₹7,500 rollover fees = ₹17,500 total repaid.
      // Net profit extracted on ₹7,500 disbursed = ₹17,500 - ₹7,500 = ₹10,000 (+133%!).
      const upfrontCut = Math.round(principal * (s.upfrontDeductionPct / 100))
      const cashDisbursed = Math.max(1, principal - upfrontCut)
      const rolloverTotal = Math.round(s.rolloverFeePerWeek * s.rolloverWeeks)
      const totalRepaid = principal + rolloverTotal
      const totalProfit = totalRepaid - cashDisbursed // = upfrontCut + rolloverTotal

      return {
        principal: cashDisbursed,
        effectiveBaseLabel: t(lang, 'खाते में आए (असली कैश)', 'Haath Mein Aaye (Cash Disbursed)', 'Cash Received in Hand'),
        headlineMonthlyPayment: s.rolloverFeePerWeek,
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / cashDisbursed,
        breakdownLines: [
          {
            label: t(lang, 'खाते में आए (असली कैश)', 'Haath Mein Aaye (Cash Received)', 'Actual Cash Disbursed'),
            value: cashDisbursed,
          },
          {
            label: t(
              lang,
              `पहले काटी गई फीस (${s.upfrontDeductionPct}%)`,
              `Upfront Kati Fee (${s.upfrontDeductionPct}%)`,
              `Upfront Deducted Fee (${s.upfrontDeductionPct}%)`
            ),
            value: upfrontCut,
            highlight: true,
          },
          {
            label: t(
              lang,
              `${s.rolloverWeeks} हफ़्ते रोलओवर और लेट पेनल्टी`,
              `${s.rolloverWeeks} Hafte Rollover & Late Penalty`,
              `${s.rolloverWeeks} Weeks Rollover & Late Penalties`
            ),
            value: rolloverTotal,
            highlight: true,
          },
        ],
      }
    }

    case 'monthly_meter_interest': {
      const monthlyInterest = Math.round(principal * (s.monthlyRatePct / 100))
      const totalInterest = monthlyInterest * s.termMonths
      const totalRepaid = principal + totalInterest

      return {
        principal,
        headlineMonthlyPayment: monthlyInterest,
        totalRepaid,
        totalProfit: totalInterest,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: t(lang, 'मूलधन (उधार राशि)', 'Mool Dhan (Principal)', 'Principal Borrowed'), value: principal },
          {
            label: t(
              lang,
              `${s.monthlyRatePct}%/माह (= ${s.monthlyRatePct * 12}%/साल!) × ${s.termMonths} माह`,
              `${s.monthlyRatePct}%/mo (= ${s.monthlyRatePct * 12}%/yr!) × ${s.termMonths} mo`,
              `${s.monthlyRatePct}%/mo (= ${s.monthlyRatePct * 12}%/yr!) × ${s.termMonths} mo`
            ),
            value: totalInterest,
            highlight: true,
          },
        ],
      }
    }

    case 'bnpl_late_trap': {
      const interest = Math.round(
        principal * (s.penaltyApr / 100) * (s.overdueMonths / 12)
      )
      const totalProfit = s.lateFeeFlat + interest
      const totalRepaid = principal + totalProfit

      return {
        principal,
        headlineMonthlyPayment: Math.round(principal / 3),
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: t(lang, 'शॉपिंग बिल राशि', 'Shopping Bill Amount', 'Shopping Bill'), value: principal },
          {
            label: t(lang, 'लेट फीस + ऑटो-डेबिट बाउंस चार्ज', 'Late Fee + Auto-Debit Bounce Charge', 'Flat Late Fees + Bounce Charges'),
            value: s.lateFeeFlat,
            highlight: true,
          },
          {
            label: t(
              lang,
              `पेनल्टी ब्याज (${s.penaltyApr}% APR, ${s.overdueMonths} माह)`,
              `Penalty Byaaj (${s.penaltyApr}% APR, ${s.overdueMonths} mo)`,
              `Penalty Interest (${s.penaltyApr}% APR, ${s.overdueMonths} mo)`
            ),
            value: interest,
            highlight: true,
          },
        ],
      }
    }

    case 'gold_bullet': {
      const monthlyInterest = (principal * (s.apr / 100)) / 12
      const totalInterest = Math.round(monthlyInterest * s.termMonths)
      const totalProfit = totalInterest + s.renewalOrAuctionFee
      const totalRepaid = principal + totalProfit

      return {
        principal,
        headlineMonthlyPayment: Math.round(monthlyInterest),
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          {
            label: t(lang, 'गोल्ड लोन मूलधन (अंत में एक साथ बाकी!)', 'Gold Loan Principal (Full Due at End!)', 'Gold Loan Principal (Due in Full!)'),
            value: principal,
          },
          {
            label: t(
              lang,
              `सिर्फ ब्याज (${s.termMonths} माह @ ${s.apr}%)`,
              `Sirf Byaaj (${s.termMonths} mo @ ${s.apr}%)`,
              `Interest-Only (${s.termMonths} mo @ ${s.apr}%)`
            ),
            value: totalInterest,
          },
          {
            label: t(lang, 'रिन्यूअल / नीलामी पेनल्टी फीस', 'Renewal / Auction Penalty Fee', 'Renewal / Penal Auction Fee'),
            value: s.renewalOrAuctionFee,
            highlight: true,
          },
        ],
      }
    }

    case 'payday_rollover': {
      const totalFees = Math.round(s.feePerCycle * s.expectedCycles)
      const totalRepaid = principal + totalFees
      return {
        principal,
        headlineMonthlyPayment: s.feePerCycle,
        totalRepaid,
        totalProfit: totalFees,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: 'Cash Advance Principal', value: principal },
          { label: `Initial ${s.cycleDays}-Day Fee`, value: s.feePerCycle },
          {
            label: `${s.expectedCycles - 1} Rollover Extensions`,
            value: s.feePerCycle * (s.expectedCycles - 1),
            highlight: true,
          },
        ],
      }
    }

    case 'deferred_interest': {
      const paidDuringPromo = s.customerMonthlyPayment * s.promoMonths
      const remainingAtCliff = Math.max(0, principal - paidDuringPromo)
      const retroactiveInterest = Math.round(
        principal * (s.deferredApr / 100) * (s.promoMonths / 12)
      )
      const balanceAfterCliff = remainingAtCliff + retroactiveInterest
      const postMonthly = calcMonthlyAmortizedPayment(
        balanceAfterCliff,
        s.postPromoApr,
        s.postPromoMonths
      )
      const postInterest = Math.round(
        postMonthly * s.postPromoMonths - balanceAfterCliff
      )
      const totalProfit = retroactiveInterest + postInterest
      const totalRepaid = principal + totalProfit

      return {
        principal,
        headlineMonthlyPayment: s.customerMonthlyPayment,
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: 'Original Purchase Principal', value: principal },
          {
            label: `Retroactive ${s.deferredApr}% Interest Cliff`,
            value: retroactiveInterest,
            highlight: true,
          },
          {
            label: `Post-Promo Interest (${s.postPromoMonths} mo @ ${s.postPromoApr}%)`,
            value: postInterest,
          },
        ],
      }
    }

    case 'arm': {
      const teaserMonthly = calcMonthlyAmortizedPayment(
        principal,
        s.teaserApr,
        s.totalMonths
      )
      const balanceAtReset = calcRemainingBalance(
        principal,
        s.teaserApr,
        s.totalMonths,
        s.teaserMonths
      )
      const remainingMonths = s.totalMonths - s.teaserMonths
      const resetMonthly = calcMonthlyAmortizedPayment(
        balanceAtReset,
        s.resetApr,
        remainingMonths
      )
      const totalTeaserPaid = teaserMonthly * s.teaserMonths
      const totalResetPaid = resetMonthly * remainingMonths
      const totalRepaid = Math.round(totalTeaserPaid + totalResetPaid)
      const totalProfit = Math.round(totalRepaid - principal)

      const teaserInterest = Math.round(
        totalTeaserPaid - (principal - balanceAtReset)
      )
      const resetInterest = Math.max(0, totalProfit - teaserInterest)

      return {
        principal,
        headlineMonthlyPayment: Math.round(teaserMonthly),
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: 'Home Loan Principal', value: principal },
          {
            label: `Teaser Period Interest (${s.teaserMonths / 12} yrs @ ${s.teaserApr}%)`,
            value: teaserInterest,
          },
          {
            label: `Reset Period Interest (${remainingMonths / 12} yrs @ ${s.resetApr}%)`,
            value: resetInterest,
            highlight: true,
          },
        ],
      }
    }

    case 'min_payment_card': {
      // Simulates paying Minimum Amount Due until full payoff (or simulatedMonths cap).
      // Per RBI Master Direction (Credit Card & Debit Card, 2022/2024), GST on finance
      // charges is billed each cycle and is NOT capitalized into compounding principal.
      let balance = principal
      const monthlyRate = s.apr / 100 / 12
      const gstPct = s.gstOnInterestPct ?? 0
      let totalInterest = 0
      let totalGst = 0
      let monthsElapsed = 0
      const firstMinPayment = Math.max(
        s.minPaymentFloor,
        Math.round(principal * (s.minPaymentPct / 100))
      )

      for (let m = 0; m < s.simulatedMonths && balance > 0.01; m++) {
        monthsElapsed += 1
        const interest = balance * monthlyRate
        const gst = interest * (gstPct / 100)
        totalInterest += interest
        totalGst += gst
        const minPay = Math.max(s.minPaymentFloor, balance * (s.minPaymentPct / 100))
        const paymentExGst = Math.min(balance + interest, minPay)
        balance = balance + interest - paymentExGst
      }

      // If cap reached before full payoff, settle remaining principal at end so principalPaid === principal
      const principalPaid = principal
      const roundedInterest = Math.round(totalInterest)
      const roundedGst = Math.round(totalGst)
      const totalProfit = roundedInterest + roundedGst
      const totalRepaid = principalPaid + totalProfit
      const yrsText = (monthsElapsed / 12).toFixed(1).replace(/\.0$/, '')

      const breakdownLines: ComputedLoanMetrics['breakdownLines'] = [
        {
          label: t(lang, 'शुरुआती कार्ड बिल', 'Initial Card Bill', 'Initial Card Balance'),
          value: principalPaid,
        },
        {
          label: t(
            lang,
            `चक्रवृद्धि ब्याज (${monthsElapsed} माह / ~${yrsText} साल @ ${s.apr}%)`,
            `Compounded Byaaj (${monthsElapsed} mo / ~${yrsText} yrs @ ${s.apr}%)`,
            `Compounded Interest (${monthsElapsed} mo / ~${yrsText} yrs @ ${s.apr}%)`
          ),
          value: roundedInterest,
          highlight: true,
        },
      ]
      if (roundedGst > 0) {
        breakdownLines.push({
          label: t(
            lang,
            `ब्याज पर ${gstPct}% GST (RBI नियमानुसार गैर-चक्रवृद्धि)`,
            `Byaaj par ${gstPct}% GST (Non-compounded)`,
            `${gstPct}% GST on Finance Charges`
          ),
          value: roundedGst,
          highlight: true,
        })
      }

      return {
        principal: principalPaid,
        headlineMonthlyPayment: firstMinPayment,
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principalPaid,
        breakdownLines,
      }
    }

    case 'balloon_interest_only': {
      const monthlyInterest = (principal * (s.apr / 100)) / 12
      const totalInterestOnly = Math.round(monthlyInterest * s.interestOnlyMonths)
      const totalProfit = totalInterestOnly + s.refinanceFee
      const totalRepaid = principal + totalProfit

      return {
        principal,
        headlineMonthlyPayment: Math.round(monthlyInterest),
        totalRepaid,
        totalProfit,
        effectiveTotalMultiplier: totalRepaid / principal,
        breakdownLines: [
          { label: 'Principal (Still Owed in Full!)', value: principal },
          {
            label: `Interest-Only Payments (${s.interestOnlyMonths} mo @ ${s.apr}%)`,
            value: totalInterestOnly,
          },
          {
            label: 'Balloon Cliff Refinance Fee',
            value: s.refinanceFee,
            highlight: true,
          },
        ],
      }
    }
  }
}

export function formatMoney(amount: number, currency: CurrencyFormat): string {
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
}

export function getBestProfitOption(
  principal: number,
  options: LoanOption[],
  lang: LangCode = 'en'
): { option: LoanOption; metrics: ComputedLoanMetrics } {
  let best = {
    option: options[0],
    metrics: evaluateLoanOption(principal, options[0], lang),
  }
  for (let i = 1; i < options.length; i++) {
    const metrics = evaluateLoanOption(principal, options[i], lang)
    if (metrics.totalProfit > best.metrics.totalProfit) {
      best = { option: options[i], metrics }
    }
  }
  return best
}
