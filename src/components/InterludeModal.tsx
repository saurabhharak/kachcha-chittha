import React, { useEffect, useRef } from 'react'
import { BellRing, ArrowRight, Unlock } from 'lucide-react'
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
      ? 'मैनेजर का अर्जेंट संदेश'
      : lang === 'hinglish'
        ? 'BOSS KA URGENT MEMO'
        : 'INCOMING DESK MEMO'
  const badgeText = lang === 'hi' ? 'बॉस' : 'BOSS'
  const ctaText =
    lang === 'hi'
      ? 'काउंटर पर वापस चलो'
      : lang === 'hinglish'
        ? 'Counter Par Wapas Chalo'
        : 'Back to the Loan Window'

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={bannerText}>
      <div className="interlude-card">
        <div className="interlude-banner">
          <BellRing size={18} />
          <span>{bannerText}</span>
        </div>

        <div className="interlude-sender">
          <div className="boss-avatar-badge">{badgeText}</div>
          <div>
            <div className="interlude-name">{interlude.senderName}</div>
            <div className="interlude-role">{interlude.senderTitle}</div>
          </div>
        </div>

        <h2 className="interlude-subject">{interlude.subject}</h2>
        <p className="interlude-body">{interlude.body}</p>

        <div className="interlude-unlock">
          <Unlock size={16} />
          <span>{interlude.unlockedFeature}</span>
        </div>

        <button
          ref={btnRef}
          type="button"
          className="btn-primary-lg full-width"
          onClick={onContinue}
        >
          {ctaText} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
