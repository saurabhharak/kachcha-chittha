import React from 'react'
import type { CurrencyFormat, LangCode } from '../types/game'
import { formatMoney } from '../engine/loanMath'

interface MoneyShockBarProps {
  principal: number
  baseLabel?: string
  totalRepaid: number
  profit: number
  currency: CurrencyFormat
  lang?: LangCode
  compact?: boolean
}

export const MoneyShockBar: React.FC<MoneyShockBarProps> = ({
  principal,
  baseLabel,
  totalRepaid,
  profit,
  currency,
  lang = 'en',
  compact = false,
}) => {
  const safeTotal = Math.max(totalRepaid, principal, 1)
  const truePrincipalPct = Math.round((principal / safeTotal) * 100)
  const trueExtraPct = Math.max(0, 100 - truePrincipalPct)
  const principalPct = Math.max(14, Math.min(92, truePrincipalPct))
  const extraPct = Math.max(0, 100 - principalPct)
  const extraRatePct = Math.round((profit / Math.max(1, principal)) * 100)

  const defaultBaseLbl =
    lang === 'hi' ? 'असली लोन की रकम' : lang === 'hinglish' ? 'Asli loan amount' : 'Borrowed'
  const totalLbl =
    lang === 'hi' ? 'टोटल चुकाया' : lang === 'hinglish' ? 'Total chukaya' : 'Total repaid'
  const barBaseLbl =
    lang === 'hi' ? 'असली रकम' : lang === 'hinglish' ? 'Asli rakam' : 'Principal'
  const extraCalloutLbl =
    lang === 'hi'
      ? 'ऊपर से एक्स्ट्रा गया (ब्याज + फीस)'
      : lang === 'hinglish'
        ? 'Upar se extra gaya (byaaj + fees)'
        : 'Extra interest & fees'

  return (
    <div className={`shock-bar-card ${compact ? 'shock-compact' : ''}`}>
      <div className="shock-row-top">
        <div className="shock-metric">
          <span className="shock-lbl">{baseLabel ?? defaultBaseLbl}</span>
          <strong className="shock-val-base">{formatMoney(principal, currency)}</strong>
        </div>
        <div className="shock-arrow" aria-hidden="true">
          →
        </div>
        <div className="shock-metric shock-metric-right">
          <span className="shock-lbl">{totalLbl}</span>
          <strong className="shock-val-total">{formatMoney(totalRepaid, currency)}</strong>
        </div>
      </div>

      {/* Quiet two-tone stacked comparison bar: neutral ink base + vermilion extra */}
      <div
        className="shock-track"
        role="img"
        aria-label={`${barBaseLbl} ${truePrincipalPct}%, ${extraCalloutLbl} ${trueExtraPct}%`}
      >
        <div className="shock-fill-base" style={{ width: `${principalPct}%` }}>
          {principalPct >= 28 && <span>{barBaseLbl}</span>}
        </div>
        <div className="shock-fill-extra" style={{ width: `${extraPct}%` }}>
          {extraPct >= 14 && <span>+{extraRatePct}%</span>}
        </div>
      </div>

      <div className="shock-extra-callout">
        <span className="shock-legend-item">
          <span className="shock-dot-extra" aria-hidden="true" />
          {extraCalloutLbl}
        </span>
        <strong>
          +{formatMoney(profit, currency)} (+{extraRatePct}%)
        </strong>
      </div>
    </div>
  )
}
