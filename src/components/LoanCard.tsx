import React from 'react'
import { ArrowRight, Check, FileText } from 'lucide-react'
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

  const offerWord = lang === 'hi' ? 'ऑफर' : 'Offer'

  return (
    <button
      type="button"
      className={cardClasses}
      disabled={disabled}
      onClick={() => onSelect(option)}
      aria-label={`${offerWord} ${option.code}: ${option.title}`}
    >
      {/* Top metadata row */}
      <div className="loan-card-top">
        <span className="loan-code">
          {offerWord} {option.code}
        </span>
        <span className="loan-badge">{option.badge}</span>
      </div>

      {/* Title & tagline */}
      <h3 className="loan-title">{option.title}</h3>
      <p className="loan-tagline">{option.tagline}</p>

      {/* Primary tabular figure well */}
      <div className="loan-headline-box">
        <div className="loan-headline-amount">
          {formatMoney(metrics.headlineMonthlyPayment, currency)}
        </div>
        <div className="loan-headline-sub">{option.displayPaymentLabel}</div>
      </div>

      {/* Fine print bullets */}
      <div className="loan-fineprint">
        <div className="loan-fineprint-label">
          <FileText size={16} strokeWidth={1.5} />
          <span>{ui?.finePrintHeader ?? 'Contract terms'}</span>
        </div>
        <ul>
          {option.finePrint.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>

      {/* Vermilion rubber seal when stamped */}
      {isSelected && (
        <div className="approved-stamp" aria-hidden="true">
          {ui?.approvedStampText ?? 'Approved'}
        </div>
      )}

      {/* Footer: reveal vs action */}
      {revealed ? (
        <div className={`loan-reveal-footer ${isBestProfit ? 'is-max' : ''}`}>
          <div className="loan-reveal-row">
            <span>{ui?.totalPaidLabel ?? 'Total paid'}</span>
            <strong>{formatMoney(metrics.totalRepaid, currency)}</strong>
          </div>
          <div className="loan-reveal-row profit-row">
            <span>{ui?.yourProfitLabel ?? 'Shop profit'}</span>
            <strong>+{formatMoney(metrics.totalProfit, currency)}</strong>
          </div>
          {isBestProfit && (
            <div className="max-profit-pill">
              <Check size={16} strokeWidth={1.5} />
              <span>{ui?.maxProfitPill ?? 'Highest profit'}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="loan-cta-strip">
          <span>
            {ui?.stampOfferPrefix ?? 'Approve Offer'} {option.code}
          </span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </div>
      )}
    </button>
  )
}
