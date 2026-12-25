import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Film,
  Heart,
  MessageSquare,
  RotateCcw,
  Share2,
  ShieldCheck,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react'
import type { GamePack, LoanOption } from '../types/game'
import {
  evaluateLoanOption,
  formatMoney,
  getBestProfitOption,
  getPackLang,
} from '../engine/loanMath'
import { sound } from '../engine/sound'
import { CustomerAvatar } from './CustomerAvatar'
import { MoneyShockBar } from './MoneyShockBar'

interface ShortsStudioProps {
  pack: GamePack
  availablePacks: GamePack[]
  initialEpIdx?: number
  onSelectPack: (packId: string) => void
  onExit: () => void
  muted: boolean
  onToggleMute: () => void
}

const BEAT_NAMES_HI = [
  '1. हुक (0–3s)',
  '2. ऑफर (3–12s)',
  '3. 3s टाइमर',
  '4. लोन पास',
  '5. असली हिसाब',
  '6. बचने का तरीका',
]

const BEAT_NAMES_EN = [
  '1. Hook (0–3s)',
  '2. Offers (3–12s)',
  '3. 3s guess',
  '4. Stamp',
  '5. Math reveal',
  '6. Takeaway',
]

export const ShortsStudio: React.FC<ShortsStudioProps> = ({
  pack,
  availablePacks,
  initialEpIdx = 0,
  onSelectPack,
  onExit,
  muted,
  onToggleMute,
}) => {
  const [epIdx, setEpIdx] = useState(() =>
    Math.max(0, Math.min(initialEpIdx, pack.scenarios.length - 1))
  )
  const [beat, setBeat] = useState(0)
  const [showSafeZones, setShowSafeZones] = useState(false)
  const [countdown, setCountdown] = useState(3)
  const [shaking, setShaking] = useState(false)
  const [manualChosen, setManualChosen] = useState<LoanOption | null>(null)

  const scenario = pack.scenarios[epIdx] ?? pack.scenarios[0]
  const lang = getPackLang(pack.id)
  const isHindi = lang === 'hi'
  const isHinglish = lang === 'hinglish'
  const isIndia = pack.family === 'india'
  const beatNames = isHindi ? BEAT_NAMES_HI : BEAT_NAMES_EN

  useEffect(() => {
    if (epIdx >= pack.scenarios.length) {
      setEpIdx(0)
    }
  }, [pack.scenarios.length, epIdx])

  const optionMetrics = useMemo(
    () =>
      scenario.options.map((opt) => ({
        option: opt,
        metrics: evaluateLoanOption(scenario.amountNeeded, opt, lang),
      })),
    [scenario, lang]
  )

  const best = useMemo(
    () => getBestProfitOption(scenario.amountNeeded, scenario.options, lang),
    [scenario, lang]
  )

  const activeChoice = manualChosen ?? best.option
  const activeMetrics = useMemo(
    () => evaluateLoanOption(scenario.amountNeeded, activeChoice, lang),
    [scenario, activeChoice, lang]
  )

  useEffect(() => {
    setBeat(0)
    setManualChosen(null)
    setCountdown(3)
  }, [epIdx, pack.id])

  useEffect(() => {
    if (beat !== 2) return
    setCountdown(3)
    sound.playTick(false)
    const t1 = setTimeout(() => {
      setCountdown(2)
      sound.playTick(false)
    }, 1000)
    const t2 = setTimeout(() => {
      setCountdown(1)
      sound.playTick(true)
    }, 2000)
    const t3 = setTimeout(() => {
      setCountdown(0)
      sound.playTick(true)
    }, 3000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [beat])

  useEffect(() => {
    if (beat === 3) {
      sound.playStamp()
      setShaking(true)
      const t = setTimeout(() => {
        sound.playCashRegister()
        setShaking(false)
      }, 220)
      return () => clearTimeout(t)
    }
    if (beat === 4) {
      sound.playShockReveal()
    }
    if (beat === 5) {
      sound.playCashRegister()
    }
  }, [beat])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      if (e.code === 'Space' || e.code === 'ArrowRight') {
        e.preventDefault()
        setBeat((b) => Math.min(5, b + 1))
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault()
        setBeat((b) => Math.max(0, b - 1))
      } else if (e.key === '1' || e.key === '2' || e.key === '3') {
        const idx = Number(e.key) - 1
        const opt = scenario.options[idx]
        if (opt && beat >= 1 && beat <= 3) {
          e.preventDefault()
          setManualChosen(opt)
          setBeat(3)
        }
      } else if (e.key === 'r' || e.key === 'R') {
        setBeat(0)
        setManualChosen(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [beat, scenario.options])

  const handleCardTap = (opt: LoanOption) => {
    setManualChosen(opt)
    setBeat(3)
  }

  const avatarMood: 'hopeful' | 'happy' | 'shocked' | 'suspicious' =
    beat < 3 ? 'hopeful' : beat === 3 ? 'happy' : 'shocked'

  const script = scenario.shortsScript

  const timerPrompt = isHindi
    ? 'सबसे ज़्यादा कमाई किसमें होगी — कमेंट में बताओ'
    : isHinglish
      ? 'Sabse zyada kamai kisme hogi — comment mein batao'
      : 'Highest profit deal — comment A, B, or C'

  const timerDoneLabel = isHindi ? 'टाइम खत्म' : 'Time up'
  const offerPrefix = isHindi ? 'ऑफर' : 'Offer'

  return (
    <div className="studio-layout">
      {/* LEFT / CENTER: Exact 9:16 Warm Bahi-Khaata Paper Frame */}
      <div className="studio-stage-area">
        <div className={`shorts-phone-frame ${shaking ? 'is-shaking' : ''}`}>
          {/* Top Brand Strip */}
          <div className="shorts-top-strip">
            <span className="shorts-brand-mark">
              <span className="ledger-mark-bar" aria-hidden="true" />
              {pack.brandName}
            </span>
            <span className="shorts-shop-mini">{pack.shopName}</span>
            <span className="shorts-ep-pill">Ep {scenario.roundNumber}</span>
          </div>

          {/* Main Vertical Content — Safe-zone padded clear of right 15% & bottom 18% YT UI */}
          <div className="shorts-body">
            {/* BEAT 0–3: Customer + Cards Stage */}
            {beat <= 3 && (
              <>
                <div
                  className={`shorts-customer-card ledger-accent-left ${
                    beat === 0 ? 'shorts-hook-hero' : ''
                  }`}
                >
                  <div className="shorts-customer-top">
                    <CustomerAvatar
                      appearance={scenario.avatar}
                      mood={avatarMood}
                      size={beat === 0 ? 96 : 64}
                    />
                    <div className="shorts-customer-info">
                      <div className="shorts-cname">{scenario.name}</div>
                      <div className="shorts-crole">{scenario.ageRole}</div>
                      <div className="shorts-amount-line">
                        <strong>{formatMoney(scenario.amountNeeded, pack.currency)}</strong> ·{' '}
                        <span>{scenario.needTitle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shorts-hook-bubble">
                    {beat === 0 && scenario.shortsHookLine
                      ? scenario.shortsHookLine
                      : beat === 3
                        ? activeChoice.customerReaction
                        : scenario.customerQuote}
                  </div>
                </div>

                {/* Beat 2: 3-Second Audience Guess Timer */}
                {beat === 2 && (
                  <div className="shorts-timer-banner">
                    <div className="shorts-timer-top">
                      <Timer size={16} strokeWidth={1.5} />
                      <span>{timerPrompt}</span>
                      <strong className="shorts-timer-num">
                        {countdown > 0 ? `${countdown}s` : timerDoneLabel}
                      </strong>
                    </div>
                    <div className="shorts-timer-bar">
                      <div
                        className="shorts-timer-fill"
                        style={{ transform: `scaleX(${countdown / 3})` }}
                      />
                    </div>
                  </div>
                )}

                {/* Beat 1–3: 3 Clean Ledger Loan Slips */}
                {beat >= 1 && (
                  <div className="shorts-cards-stack">
                    {optionMetrics.map(({ option, metrics }) => {
                      const isStamped = beat === 3 && option.id === activeChoice.id
                      const bullets = option.shortsBullets ?? option.finePrint.slice(0, 2)
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleCardTap(option)}
                          className={`shorts-loan-card ${isStamped ? 'is-stamped' : ''} ${
                            beat === 3 && !isStamped ? 'is-faded' : ''
                          }`}
                        >
                          <div className="shorts-card-left">
                            <span className="shorts-card-code">{option.code}</span>
                            <div className="shorts-card-text">
                              <div className="shorts-card-title">{option.title}</div>
                              <div className="shorts-card-bullets">
                                {bullets.map((b, i) => (
                                  <span key={i}>· {b}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="shorts-card-right">
                            <div className="shorts-card-emi">
                              {formatMoney(metrics.headlineMonthlyPayment, pack.currency)}
                            </div>
                            <div className="shorts-card-sub">{option.displayPaymentLabel}</div>
                          </div>

                          {isStamped && (
                            <div className="shorts-stamp-slam">
                              {pack.ui?.approvedStampText ?? 'Approved'}
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {beat === 0 && (
                  <div className="shorts-teaser-footer">
                    <span>
                      {pack.shopName} · {pack.ui?.shopSubBanner ?? 'Fast cash, long terms'}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* BEAT 4: KACHCHA CHITTHA VISUAL MATH REVEAL */}
            {beat === 4 && (
              <div className="shorts-reveal-panel">
                <div className="shorts-kc-banner">
                  {pack.ui?.reportBrandStamp ?? 'The real math'}
                </div>

                <div className="shorts-reveal-header ledger-accent-left">
                  <CustomerAvatar appearance={scenario.avatar} mood="shocked" size={60} />
                  <div>
                    <div className="shorts-reveal-tag">{scenario.conceptTag}</div>
                    <div className="shorts-reveal-deal">
                      {offerPrefix} {activeChoice.code}: {activeChoice.title}
                    </div>
                  </div>
                </div>

                <MoneyShockBar
                  principal={activeMetrics.principal}
                  baseLabel={activeMetrics.effectiveBaseLabel}
                  totalRepaid={activeMetrics.totalRepaid}
                  profit={activeMetrics.totalProfit}
                  currency={pack.currency}
                  lang={lang}
                  compact
                />

                <div className="shorts-receipt-mini">
                  {activeMetrics.breakdownLines.map((line, i) => (
                    <div
                      key={i}
                      className={`shorts-receipt-row ${line.highlight ? 'is-hot' : ''}`}
                    >
                      <span>{line.label}</span>
                      <strong>{formatMoney(line.value, pack.currency)}</strong>
                    </div>
                  ))}
                </div>

                <div className="shorts-boss-line">
                  <strong>{pack.bossName}:</strong> {activeChoice.bossReaction}
                </div>
              </div>
            )}

            {/* BEAT 5: 1-LINE BACHAV NIYAM (END CARD) */}
            {beat === 5 && (
              <div className="shorts-mantra-panel">
                <div className="shorts-mantra-badge">
                  <ShieldCheck size={16} strokeWidth={1.5} />
                  <span>
                    {isHindi ? 'बचने का तरीका' : isIndia ? 'Bachne ka tarika' : 'Survival rule'}
                  </span>
                </div>

                <h2 className="shorts-mantra-concept">{scenario.conceptTag}</h2>

                <div className="shorts-mantra-box ledger-accent-left">
                  <p>{scenario.borrowerDefenseTip}</p>
                </div>

                {scenario.rbiOrTrustBadge && (
                  <div className="shorts-rbi-pill">{scenario.rbiOrTrustBadge}</div>
                )}

                <div className="shorts-comment-cta">
                  <strong>
                    {isHindi
                      ? 'कमेंट में बताओ'
                      : isHinglish
                        ? 'Comment mein batao'
                        : 'Comment below'}
                  </strong>
                  <p>
                    {script?.commentBait ??
                      (isHindi
                        ? 'आपने पहले A, B या C — क्या सोचा था'
                        : 'Which option did you guess first — A, B, or C')}
                  </p>
                </div>

                <div className="shorts-brand-watermark">
                  {pack.brandName} · {pack.shopName}
                </div>
              </div>
            )}
          </div>

          {/* YouTube Shorts Safe-Zone Overlay Guide (uses Lucide icons, zero emoji) */}
          {showSafeZones && (
            <div className="yt-safe-overlay" aria-hidden="true">
              <div className="yt-safe-right">
                <span>YT UI</span>
                <Heart size={16} strokeWidth={1.5} />
                <MessageSquare size={16} strokeWidth={1.5} />
                <Share2 size={16} strokeWidth={1.5} />
              </div>
              <div className="yt-safe-bottom">
                YouTube Shorts safe zone — keep text above this line
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Quiet Graphite Creator Sidebar (OUTSIDE 9:16 crop) */}
      <aside className="studio-sidebar">
        <div className="studio-sidebar-top">
          <div className="studio-badge">
            <Film size={16} strokeWidth={1.5} />
            <span>9:16 Shorts Director</span>
          </div>
          <button type="button" className="studio-exit-btn" onClick={onExit}>
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span>Exit</span>
          </button>
        </div>

        {/* Language switcher */}
        <div className="studio-control-group">
          <span className="studio-label">Language</span>
          <div className="pack-pill-row">
            {availablePacks.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === pack.id}
                className={`studio-seg-btn ${p.id === pack.id ? 'active' : ''}`}
                onClick={() => onSelectPack(p.id)}
              >
                {p.languageLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Episode Picker */}
        <div className="studio-control-group">
          <label className="studio-label" htmlFor="ep-select">
            Episode ({pack.scenarios.length})
          </label>
          <select
            id="ep-select"
            className="studio-select"
            value={epIdx}
            onChange={(e) => setEpIdx(Number(e.target.value))}
          >
            {pack.scenarios.map((s, idx) => (
              <option key={s.id} value={idx}>
                Ep {s.roundNumber}: {s.name} — {s.conceptTag}
              </option>
            ))}
          </select>
        </div>

        {/* Beat Stepper with keycaps */}
        <div className="studio-control-group">
          <div className="studio-label-row">
            <span className="studio-label">Director beats</span>
            <span className="keycap-group">
              <kbd className="keycap">Space</kbd>
              <kbd className="keycap">←</kbd>
              <kbd className="keycap">→</kbd>
              <kbd className="keycap">1–3</kbd>
            </span>
          </div>
          <div className="beat-pills-grid">
            {beatNames.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`beat-pill ${beat === idx ? 'active' : ''} ${
                  idx < beat ? 'done' : ''
                }`}
                onClick={() => setBeat(idx)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="beat-nav-row">
            <button
              type="button"
              className="studio-nav-btn"
              disabled={beat === 0}
              onClick={() => setBeat((b) => Math.max(0, b - 1))}
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="studio-nav-btn primary"
              onClick={() => {
                if (beat < 5) {
                  setBeat((b) => b + 1)
                } else {
                  setBeat(0)
                  setManualChosen(null)
                }
              }}
            >
              {beat < 5 ? (
                <>
                  <span>Next beat</span>
                  <ChevronRight size={16} strokeWidth={1.5} />
                </>
              ) : (
                <>
                  <RotateCcw size={16} strokeWidth={1.5} />
                  <span>Replay</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Studio Toggles */}
        <div className="studio-toggles-row">
          <button
            type="button"
            className={`studio-seg-btn ${showSafeZones ? 'active' : ''}`}
            onClick={() => setShowSafeZones((v) => !v)}
          >
            {showSafeZones ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
            <span>YT safe zone</span>
          </button>
          <button type="button" className="studio-seg-btn" onClick={onToggleMute}>
            {muted ? <VolumeX size={16} strokeWidth={1.5} /> : <Volume2 size={16} strokeWidth={1.5} />}
            <span>{muted ? 'Muted' : 'Sound on'}</span>
          </button>
        </div>

        {/* Live Teleprompter Script */}
        {script && (
          <div className="teleprompter-box">
            <div className="teleprompter-title">
              <FileText size={16} strokeWidth={1.5} />
              <span>Voiceover teleprompter (45s)</span>
            </div>
            <div className={`tp-line ${beat === 0 ? 'is-live' : ''}`}>
              <span>0–3s Hook</span>
              {script.hook0to3s}
            </div>
            <div className={`tp-line ${beat === 1 || beat === 2 ? 'is-live' : ''}`}>
              <span>3–14s Dilemma</span>
              {script.dilemma3to14s}
            </div>
            <div className={`tp-line ${beat === 3 || beat === 4 ? 'is-live' : ''}`}>
              <span>20–36s Reveal</span>
              {script.twistReveal20to36s}
            </div>
            <div className={`tp-line ${beat === 5 ? 'is-live' : ''}`}>
              <span>36–48s Rule</span>
              {script.bachavMantra36to48s}
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
