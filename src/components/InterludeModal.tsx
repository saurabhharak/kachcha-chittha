import React, { useEffect, useRef } from 'react'
import { ArrowRight, Bell, Unlock } from 'lucide-react'
import type { BossInterlude, LangCode } from '../types/game'

interface InterludeModalProps {
  interlude: BossInterlude
  lang: LangCode
  onContinue: () => void
}

export const InterludeModal: React.FC<InterludeModalProps> = ({
  interlude,
  lang,
  onContinue,
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    btnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault()
        onContinue()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onContinue])

  const bannerText =
    lang === 'hi'
      ? 'मैनेजर की पर्ची'
      : lang === 'hinglish'
        ? 'Manager ka memo'
        : 'Office memo'
  const ctaText =
    lang === 'hi'
      ? 'काउंटर पर वापस चलें'
      : lang === 'hinglish'
        ? 'Counter par wapas chalein'
        : 'Back to the counter'

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={bannerText}>
      <div className="interlude-card ledger-accent-left">
        <div className="interlude-meta-row">
          <Bell size={16} strokeWidth={1.5} />
          <span>{bannerText}</span>
        </div>

        <div className="interlude-sender">
          <div className="interlude-name">{interlude.senderName}</div>
          <div className="interlude-role">{interlude.senderTitle}</div>
        </div>

        <h2 className="interlude-subject">{interlude.subject}</h2>
        <p className="interlude-body">{interlude.body}</p>

        <div className="interlude-unlock">
          <Unlock size={16} strokeWidth={1.5} />
          <span>{interlude.unlockedFeature}</span>
        </div>

        <button
          ref={btnRef}
          type="button"
          className="btn-primary-lg full-width"
          onClick={onContinue}
        >
          <span>{ctaText}</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
