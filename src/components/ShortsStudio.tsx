import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Film,
  RotateCcw,
  ShieldCheck,
  Sparkles,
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
  '1. हुक (0-3s)',
  '2. ऑफर (3-12s)',
  '3. 3s टाइमर',
  '4. मंज़ूर स्टैंप',
  '5. कच्चा चिट्ठा',
  '6. बचाव मंत्र',
]

const BEAT_NAMES_EN = [
  '1. Hook (0-3s)',
  '2. Offers (3-12s)',
  '3. 3s Guess',
  '4. Stamp Slam',
  '5. Math Shock',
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

  // Clamp episode index when switching between 10-ep India packs and 9-ep US pack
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

  // Reset beat when changing episode or pack
  useEffect(() => {
    setBeat(0)
    setManualChosen(null)
    setCountdown(3)
  }, [epIdx, pack.id])

  // Countdown ticker on Beat 2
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

  // SFX & shake on Beat 3 (Stamp), Beat 4 (Reveal), Beat 5 (Mantra)
  useEffect(() => {
    if (beat === 3) {
      sound.playStamp()
      setShaking(true)
      const t = setTimeout(() => {
        sound.playCashRegister()
        setShaking(false)
      }, 240)
      return () => clearTimeout(t)
    }
    if (beat === 4) {
      sound.playShockReveal()
    }
    if (beat === 5) {
      sound.playCashRegister()
    }
  }, [beat])

  // Keyboard shortcuts: Space / ArrowRight = next beat, ArrowLeft = prev beat, 1/2/3 = pick offer, R = replay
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
    ? 'सबसे ज़्यादा कमाई किसमें? कमेंट में बताओ!'
    : isHinglish
      ? 'Sabse zyada kamai kisme? Comment A, B ya C!'
      : 'Max profit deal? Comment A, B, or C!'

  const timerDoneLabel = isHindi ? 'समय!' : isHinglish ? 'TIME UP!' : 'TIME!'
  const offerPrefix = isHindi ? 'ऑफर' : 'Offer'

  return (
    <div className="studio-layout" data-theme={pack.themeVariant}>
      {/* LEFT / CENTER: Exact 9:16 Vertical Phone Stage (Safe-zone padded for YouTube Shorts!) */}
      <div className="studio-stage-area">
        <div className={`shorts-phone-frame ${shaking ? 'is-shaking' : ''}`}>
          {/* Top Brand Strip */}
          <div className="shorts-top-strip">
            <span className="shorts-brand-pill">{pack.brandName}</span>
            <span className="shorts-shop-mini">{pack.shopName}</span>
            <span className="shorts-ep-pill">EP {scenario.roundNumber}</span>
          </div>

          {/* Main Vertical Content — Safe-zone inset keeps right 15% & bottom 18% clean! */}
          <div className="shorts-body">
            {/* BEAT 0–3: Customer + Cards Stage */}
            {beat <= 3 && (
              <>
                <div className={`shorts-customer-card ${beat === 0 ? 'shorts-hook-hero' : ''}`}>
                  <div className="shorts-customer-top">
                    <CustomerAvatar
                      appearance={scenario.avatar}
                      mood={avatarMood}
                      size={beat === 0 ? 104 : 68}
                    />
                    <div className="shorts-customer-info">
                      <div className="shorts-cname">{scenario.name}</div>
                      <div className="shorts-crole">{scenario.ageRole}</div>
                      <div className="shorts-amount-badge">
                        {formatMoney(scenario.amountNeeded, pack.currency)} • {scenario.needTitle}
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
                      <Timer size={15} />
                      <span>{timerPrompt}</span>
                      <strong className="shorts-timer-num">
                        {countdown > 0 ? `${countdown}s` : timerDoneLabel}
                      </strong>
                    </div>
                    <div className="shorts-timer-bar">
                      <div
                        className="shorts-timer-fill"
                        style={{ width: `${(countdown / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Beat 1–3: 3 Ultra-Clean Vertical Loan Cards (100% inside left 84% safe zone!) */}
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
                                  <span key={i}>• {b}</span>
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
                              {pack.ui?.approvedStampText ?? 'APPROVED'}
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {beat === 0 && (
                  <div className="shorts-teaser-footer">
                    <Sparkles size={15} />
                    <span>
                      {pack.shopName}: &ldquo;
                      {pack.ui?.shopSubBanner ?? 'Fast Cash • Zero Questions'}&rdquo;
                    </span>
                  </div>
                )}
              </>
            )}

            {/* BEAT 4: KACHCHA CHITTHA VISUAL MATH SHOCK */}
            {beat === 4 && (
              <div className="shorts-reveal-panel">
                <div className="shorts-kc-banner">
                  {pack.ui?.reportBrandStamp ?? 'THE REAL MATH!'}
                </div>

                <div className="shorts-reveal-header">
                  <CustomerAvatar appearance={scenario.avatar} mood="shocked" size={64} />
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

            {/* BEAT 5: 1-LINE BACHAV MANTRA (END CARD) */}
            {beat === 5 && (
              <div className="shorts-mantra-panel">
                <div className="shorts-mantra-badge">
                  <ShieldCheck size={18} />
                  <span>
                    {isHindi ? 'बचाव मंत्र' : isIndia ? 'BACHAV MANTRA' : 'SURVIVAL RULE'}
                  </span>
                </div>

                <h2 className="shorts-mantra-concept">{scenario.conceptTag}</h2>

                <div className="shorts-mantra-box">
                  <p>{scenario.borrowerDefenseTip}</p>
                </div>

                {scenario.rbiOrTrustBadge && (
                  <div className="shorts-rbi-pill">
                    <span>✓ {scenario.rbiOrTrustBadge}</span>
                  </div>
                )}

                <div className="shorts-comment-cta">
                  <strong>
                    {isHindi
                      ? 'कमेंट में बताओ 👇'
                      : isHinglish
                        ? 'COMMENT MEIN BATAO 👇'
                        : 'COMMENT BELOW 👇'}
                  </strong>
                  <p>
                    {script?.commentBait ??
                      (isHindi
                        ? 'तुमने पहले A, B या C — क्या सोचा था?'
                        : 'Which option did you guess first — A, B, or C?')}
                  </p>
                </div>

                <div className="shorts-brand-watermark">
                  {pack.brandName} • {pack.shopName}
                </div>
              </div>
            )}
          </div>

          {/* YouTube Shorts Safe-Zone Overlay Guide */}
          {showSafeZones && (
            <div className="yt-safe-overlay" aria-hidden="true">
              <div className="yt-safe-right">
                <span>YT UI</span>
                <div className="yt-dot">👍</div>
                <div className="yt-dot">💬</div>
                <div className="yt-dot">↗</div>
              </div>
              <div className="yt-safe-bottom">
                YOUTUBE SHORTS SAFE ZONE — KEEP IMPORTANT TEXT ABOVE THIS LINE
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Creator Director Controls & Teleprompter (OUTSIDE 9:16 recording crop!) */}
      <aside className="studio-sidebar">
        <div className="studio-sidebar-top">
          <div className="studio-badge">
            <Film size={16} /> 9:16 SHORTS DIRECTOR
          </div>
          <button type="button" className="btn-secondary-sm" onClick={onExit}>
            <ArrowLeft size={14} /> Exit Studio
          </button>
        </div>

        {/* Language / Pack switcher */}
        <div className="studio-control-group">
          <label className="studio-label">LANGUAGE / PACK</label>
          <div className="pack-pill-row">
            {availablePacks.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === pack.id}
                className={`pack-switch-btn ${p.id === pack.id ? 'active' : ''}`}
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
            EPISODE PICKER ({pack.scenarios.length} EPISODES)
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

        {/* Beat Stepper */}
        <div className="studio-control-group">
          <label className="studio-label">
            DIRECTOR BEATS (SPACEBAR / ← → / 1-2-3)
          </label>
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
              <ChevronLeft size={16} /> Prev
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
                  Next Beat <ChevronRight size={16} />
                </>
              ) : (
                <>
                  <RotateCcw size={15} /> Replay Ep
                </>
              )}
            </button>
          </div>
        </div>

        {/* Studio Toggles */}
        <div className="studio-toggles-row">
          <button
            type="button"
            className={`hud-tool-btn ${showSafeZones ? 'active' : ''}`}
            onClick={() => setShowSafeZones((v) => !v)}
          >
            {showSafeZones ? <EyeOff size={15} /> : <Eye size={15} />}
            <span>YT Safe Zone</span>
          </button>
          <button type="button" className="hud-tool-btn" onClick={onToggleMute}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{muted ? 'Muted' : 'SFX On'}</span>
          </button>
        </div>

        {/* Live Teleprompter Script */}
        {script && (
          <div className="teleprompter-box">
            <div className="teleprompter-title">
              <FileText size={14} /> VOICEOVER TELEPROMPTER (45s)
            </div>
            <div className={`tp-line ${beat === 0 ? 'is-live' : ''}`}>
              <span>0–3s HOOK:</span> {script.hook0to3s}
            </div>
            <div className={`tp-line ${beat === 1 || beat === 2 ? 'is-live' : ''}`}>
              <span>3–14s DILEMMA:</span> {script.dilemma3to14s}
            </div>
            <div className={`tp-line ${beat === 3 || beat === 4 ? 'is-live' : ''}`}>
              <span>20–36s TWIST:</span> {script.twistReveal20to36s}
            </div>
            <div className={`tp-line ${beat === 5 ? 'is-live' : ''}`}>
              <span>36–48s MANTRA:</span> {script.bachavMantra36to48s}
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
