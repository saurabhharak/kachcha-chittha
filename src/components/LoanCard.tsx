import React from 'react'
import { CheckCircle2, FileText, Sparkles } from 'lucide-react'
import type {
  ComputedLoanMetrics,
  CurrencyFormat,
  LangCode,
  LoanOption,
  PackUiLabels,
} from '../types/game'
import { formatMoney } from '../engine/loanMath'

interface LoanCardProps {
  option: LoanOption
  metrics: ComputedLoanMetrics
  currency: CurrencyFormat
  lang: LangCode
  ui?: Partial<PackUiLabels>
  disabled: boolean
  isSelected: boolean
  isBestProfit: boolean
  revealed: boolean
  onSelect: (option: LoanOption) => void
}

export const LoanCard: React.FC<LoanCardProps> = ({
  option,
  metrics,
  currency,
  lang,
  ui,
  disabled,
  isSelected,
  isBestProfit,
  revealed,
  onSelect,
}) => {
  const cardClasses = [
    'loan-card',
    isSelected ? 'loan-card-selected' : '',
    revealed && isBestProfit ? 'loan-card-best' : '',
    revealed && !isSelected && !isBestProfit ? 'loan-card-dimmed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const offerWord = lang === 'hi' ? 'ऑफर' : 'OFFER'

  return (
    <button
      type="button"
      className={cardClasses}
      disabled={disabled}
      onClick={() => onSelect(option)}
      aria-label={`${offerWord} ${option.code}: ${option.title}`}
    >
      {/* Top strip */}
      <div className="loan-card-top">
        <span className="loan-code">
          {offerWord} {option.code}
        </span>
        <span className="loan-badge">{option.badge}</span>
      </div>

      {/* Title */}
      <h3 className="loan-title">{option.title}</h3>
      <p className="loan-tagline">{option.tagline}</p>

      {/* Big monthly payment box */}
      <div className="loan-headline-box">
        <div className="loan-headline-amount">
          {formatMoney(metrics.headlineMonthlyPayment, currency)}
        </div>
        <div className="loan-headline-sub">{option.displayPaymentLabel}</div>
      </div>

      {/* Fine print bullets */}
      <div className="loan-fineprint">
        <div className="loan-fineprint-label">
          <FileText size={12} /> {ui?.finePrintHeader ?? 'CONTRACT TERMS & FINE PRINT'}
        </div>
        <ul>
          {option.finePrint.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>

      {/* Stamp overlay when chosen */}
      {isSelected && (
        <div className="approved-stamp" aria-hidden="true">
          {ui?.approvedStampText ?? 'APPROVED'}
        </div>
      )}

      {/* Profit reveal footer */}
      {revealed ? (
        <div className={`loan-reveal-footer ${isBestProfit ? 'is-max' : ''}`}>
          <div className="loan-reveal-row">
            <span>{ui?.totalPaidLabel ?? 'Total Paid:'}</span>
            <strong>{formatMoney(metrics.totalRepaid, currency)}</strong>
          </div>
          <div className="loan-reveal-row profit-row">
            <span>{ui?.yourProfitLabel ?? 'Your Profit:'}</span>
            <strong>+{formatMoney(metrics.totalProfit, currency)}</strong>
          </div>
          {isBestProfit && (
            <div className="max-profit-pill">
              <Sparkles size={12} /> {ui?.maxProfitPill ?? 'MAX PROFIT CHOICE'}
            </div>
          )}
        </div>
      ) : (
        <div className="loan-cta-strip">
          <CheckCircle2 size={15} />
          <span>
            {ui?.stampOfferPrefix ?? 'STAMP & OFFER DEAL'} {option.code}
          </span>
        </div>
      )}
    </button>
  )
}
