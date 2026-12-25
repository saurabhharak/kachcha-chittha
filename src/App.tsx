import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Calculator,
  Check,
  Lightbulb,
  Play,
  Receipt,
  ShieldCheck,
  Star,
  StickyNote,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { AVAILABLE_PACKS, getDefaultPack, getPackById } from './packs'
import {
  evaluateLoanOption,
  formatMoney,
  getBestProfitOption,
  getPackLang,
} from './engine/loanMath'
import { sound } from './engine/sound'
import type { BossInterlude, LoanOption, RoundDecision } from './types/game'
import { CustomerAvatar } from './components/CustomerAvatar'
import { LoanCard } from './components/LoanCard'
import { DeskCalculator } from './components/DeskCalculator'
import { BossEmailReport } from './components/BossEmailReport'
import { InterludeModal } from './components/InterludeModal'
import { MoneyShockBar } from './components/MoneyShockBar'
import { ShortsStudio } from './components/ShortsStudio'

type GamePhase = 'title' | 'playing' | 'round_result' | 'interlude' | 'report' | 'shorts_studio'

function getInitialUrlParams(): { studio: boolean; epIdx: number; packParam: string | null } {
  if (typeof window === 'undefined') return { studio: false, epIdx: 0, packParam: null }
  const params = new URLSearchParams(window.location.search)
  const studio = params.get('studio') === '1' || params.get('mode') === 'shorts'
  const epRaw = Number(params.get('ep'))
  const epIdx = Number.isFinite(epRaw) && epRaw >= 1 ? epRaw - 1 : 0
  const packParam = params.get('pack')
  return { studio, epIdx, packParam }
}

export const App: React.FC = () => {
  const initialParams = useMemo(() => getInitialUrlParams(), [])

  const [packId, setPackId] = useState<string>(() => {
    if (initialParams.packParam) {
      return getPackById(initialParams.packParam).id
    }
    return getDefaultPack().id
  })
  const pack = useMemo(() => getPackById(packId), [packId])
  const lang = useMemo(() => getPackLang(pack.id), [pack.id])
  const ui = pack.ui
  const isHindi = lang === 'hi'
  const isHinglish = lang === 'hinglish'

  const [phase, setPhase] = useState<GamePhase>(() =>
    initialParams.studio ? 'shorts_studio' : 'title'
  )
  const [roundIdx, setRoundIdx] = useState(0)
  const [decisions, setDecisions] = useState<RoundDecision[]>([])
  const [selectedOption, setSelectedOption] = useState<LoanOption | null>(null)
  const [activeInterlude, setActiveInterlude] = useState<BossInterlude | null>(null)
  const [reputation, setReputation] = useState(4)
  const [showHint, setShowHint] = useState(false)
  const [showCalc, setShowCalc] = useState(false)
  const [muted, setMuted] = useState(false)

  const resultBannerRef = useRef<HTMLElement | null>(null)
  const secretTapCountRef = useRef(0)
  const secretTapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleSecretSignTap = () => {
    secretTapCountRef.current += 1
    if (secretTapTimerRef.current) clearTimeout(secretTapTimerRef.current)
    if (secretTapCountRef.current >= 5) {
      secretTapCountRef.current = 0
      sound.playClick()
      setPhase('shorts_studio')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    secretTapTimerRef.current = setTimeout(() => {
      secretTapCountRef.current = 0
    }, 1500)
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : lang === 'hinglish' ? 'en-IN' : 'en-US'
    document.title = `${pack.brandName} × ${pack.shopName}`
  }, [lang, pack.brandName, pack.shopName])

  // Secret Creator Shortcuts: Cmd/Ctrl+Shift+Y or Alt+Shift+S toggles 9:16 Shorts Studio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isCtrlShiftY = (e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'y'
      const isAltShiftS = e.altKey && e.shiftKey && e.key.toLowerCase() === 's'
      if (isCtrlShiftY || isAltShiftS) {
        e.preventDefault()
        setPhase((prev) => (prev === 'shorts_studio' ? 'title' : 'shorts_studio'))
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (phase === 'round_result' && resultBannerRef.current) {
      const timer = setTimeout(() => {
        resultBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 90)
      return () => clearTimeout(timer)
    }
  }, [phase])

  const currentScenario = pack.scenarios[roundIdx] ?? pack.scenarios[0]
  const totalProfit = useMemo(
    () => decisions.reduce((sum, d) => sum + d.chosenProfit, 0),
    [decisions]
  )

  const currentOptionMetrics = useMemo(() => {
    if (!currentScenario) return []
    return currentScenario.options.map((opt) => ({
      option: opt,
      metrics: evaluateLoanOption(currentScenario.amountNeeded, opt, lang),
    }))
  }, [currentScenario, lang])

  const bestForCurrent = useMemo(() => {
    if (!currentScenario) return null
    return getBestProfitOption(currentScenario.amountNeeded, currentScenario.options, lang)
  }, [currentScenario, lang])

  const selectedMetrics = useMemo(() => {
    if (!currentScenario || !selectedOption) return null
    return evaluateLoanOption(currentScenario.amountNeeded, selectedOption, lang)
  }, [currentScenario, selectedOption, lang])

  // Real Episode 1 loan-slip preview data for the hero visual (zero fake/placeholder data)
  const heroPreview = useMemo(() => {
    const ep1 = pack.scenarios[0]
    const trapOpt = ep1.options[1] // 0% No-Cost EMI
    const m = evaluateLoanOption(ep1.amountNeeded, trapOpt, lang)
    return { scenario: ep1, option: trapOpt, metrics: m }
  }, [pack, lang])

  const handleSelectPack = (nextPackId: string) => {
    sound.playClick()
    setPackId(nextPackId)
    setRoundIdx(0)
    setDecisions([])
    setSelectedOption(null)
    setActiveInterlude(null)
    setReputation(4)
    setShowHint(false)
    if (phase !== 'title' && phase !== 'shorts_studio') {
      setPhase('playing')
    }
  }

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    sound.muted = next
    if (!next) sound.playClick()
  }

  const startShift = () => {
    sound.playCashRegister()
    setRoundIdx(0)
    setDecisions([])
    setSelectedOption(null)
    setActiveInterlude(null)
    setReputation(4)
    setShowHint(false)
    setShowCalc(false)
    setPhase('playing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectLoan = (option: LoanOption) => {
    if (phase !== 'playing' || !currentScenario || !bestForCurrent) return
    sound.playStamp()

    const chosenMetrics = evaluateLoanOption(currentScenario.amountNeeded, option, lang)
    const hitMaxProfit = option.id === bestForCurrent.option.id

    setTimeout(() => {
      if (hitMaxProfit) {
        sound.playCashRegister()
      } else {
        sound.playMissedProfit()
      }
    }, 110)

    const decision: RoundDecision = {
      scenarioId: currentScenario.id,
      roundNumber: currentScenario.roundNumber,
      customerName: currentScenario.name,
      needTitle: currentScenario.needTitle,
      conceptTag: currentScenario.conceptTag,
      amountNeeded: currentScenario.amountNeeded,
      chosenOptionId: option.id,
      chosenOptionCode: option.code,
      chosenOptionTitle: option.title,
      chosenProfit: chosenMetrics.totalProfit,
      chosenTotalRepaid: chosenMetrics.totalRepaid,
      maxProfit: bestForCurrent.metrics.totalProfit,
      maxProfitOptionCode: bestForCurrent.option.code,
      maxProfitOptionTitle: bestForCurrent.option.title,
      hitMaxProfit,
      reputationDelta: option.reputationDelta,
      realWorldLesson: currentScenario.realWorldLesson,
    }

    setSelectedOption(option)
    setDecisions((prev) => [...prev, decision])
    setReputation((prev) => Math.max(1, Math.min(5, prev + option.reputationDelta)))
    setPhase('round_result')
  }

  const handleNextCustomer = () => {
    sound.playClick()
    if (!currentScenario) return

    const interlude = pack.interludes.find((i) => i.afterRound === currentScenario.roundNumber)
    if (interlude) {
      sound.playPager()
      setActiveInterlude(interlude)
      setPhase('interlude')
      return
    }

    advanceRound()
  }

  const advanceRound = () => {
    setSelectedOption(null)
    setShowHint(false)
    if (roundIdx + 1 >= pack.scenarios.length) {
      sound.playCashRegister()
      setPhase('report')
    } else {
      setRoundIdx((prev) => prev + 1)
      setPhase('playing')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCloseInterlude = () => {
    sound.playClick()
    setActiveInterlude(null)
    advanceRound()
  }

  const avatarMood: 'hopeful' | 'happy' | 'shocked' | 'suspicious' = useMemo(() => {
    if (phase === 'playing') return 'hopeful'
    if (!selectedOption) return 'hopeful'
    if (selectedOption.reputationDelta >= 0) return 'happy'
    if (selectedOption.reputationDelta === -1) return 'shocked'
    return 'suspicious'
  }, [phase, selectedOption])

  if (phase === 'shorts_studio') {
    return (
      <ShortsStudio
        pack={pack}
        availablePacks={AVAILABLE_PACKS}
        initialEpIdx={initialParams.epIdx}
        onSelectPack={handleSelectPack}
        onExit={() => setPhase('title')}
        muted={muted}
        onToggleMute={toggleMute}
      />
    )
  }

  // Asymmetric Editorial Ledger Hero (Quiet paper chrome + real loan-slip product preview)
  if (phase === 'title') {
    return (
      <div className="title-shell" data-theme={pack.themeVariant}>
        <header className="landing-nav">
          <div className="landing-brand" onClick={handleSecretSignTap}>
            <span className="ledger-mark-bar" aria-hidden="true" />
            <span className="landing-brand-name">{pack.brandName}</span>
          </div>

          <div className="pack-switcher-bar" role="group" aria-label="Language">
            {AVAILABLE_PACKS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === pack.id}
                className={`pack-switch-btn ${p.id === pack.id ? 'active' : ''}`}
                onClick={() => handleSelectPack(p.id)}
              >
                {p.languageLabel}
              </button>
            ))}
          </div>
        </header>

        <main className="hero-split">
          {/* Left column: Masthead, copy, single primary action, quiet 3-step ledger index */}
          <div className="hero-copy-col">
            <div className="hero-kicker" onClick={handleSecretSignTap}>
              {ui?.shopSubBanner ?? '2 मिनट में मंज़ूरी, 2 साल की मजबूरी'}
            </div>
            <h1 className="hero-headline" onClick={handleSecretSignTap}>
              {pack.shopName}
            </h1>
            <p className="hero-subhead">{pack.introTagline}</p>

            <div className="hero-actions">
              <button type="button" className="btn-primary-xl" onClick={startShift}>
                <Play size={16} strokeWidth={1.5} />
                <span>{ui?.clockInBtn ?? 'ड्यूटी शुरू करें (10 केस)'}</span>
              </button>
            </div>

            <ol className="hero-steps-list">
              <li>
                <span className="step-num">01</span>
                <div>
                  <strong>{ui?.rule1Title}</strong>
                  <span>{ui?.rule1Body}</span>
                </div>
              </li>
              <li>
                <span className="step-num">02</span>
                <div>
                  <strong>{ui?.rule2Title}</strong>
                  <span>{ui?.rule2Body}</span>
                </div>
              </li>
              <li>
                <span className="step-num">03</span>
                <div>
                  <strong>{ui?.rule3Title}</strong>
                  <span>{ui?.rule3Body}</span>
                </div>
              </li>
            </ol>
          </div>

          {/* Right column: The Product Moment — a real Episode 1 printed loan contract slip */}
          <div className="hero-preview-col" aria-label="Sample loan ledger preview">
            <div className="preview-slip ledger-accent-left">
              <div className="preview-slip-head">
                <div className="preview-slip-meta">
                  <span className="preview-case-num">
                    {isHindi ? 'केस 01 · सैंपल' : 'Case 01 · Preview'}
                  </span>
                  <span className="preview-concept">{heroPreview.scenario.conceptTag}</span>
                </div>
                <span className="preview-seal">
                  {ui?.approvedStampText ?? 'मंज़ूर'}
                </span>
              </div>

              <div className="preview-borrower-row">
                <CustomerAvatar appearance={heroPreview.scenario.avatar} mood="hopeful" size={56} />
                <div>
                  <div className="preview-borrower-name">{heroPreview.scenario.name}</div>
                  <div className="preview-borrower-sub">
                    {heroPreview.scenario.needTitle} ·{' '}
                    {formatMoney(heroPreview.scenario.amountNeeded, pack.currency)}
                  </div>
                </div>
              </div>

              <div className="preview-offer-strip">
                <div>
                  <div className="preview-offer-title">{heroPreview.option.title}</div>
                  <div className="preview-offer-sub">{heroPreview.option.badge}</div>
                </div>
                <div className="preview-offer-emi">
                  <strong>
                    {formatMoney(heroPreview.metrics.headlineMonthlyPayment, pack.currency)}
                  </strong>
                  <span>{heroPreview.option.displayPaymentLabel}</span>
                </div>
              </div>

              <MoneyShockBar
                principal={heroPreview.metrics.principal}
                baseLabel={heroPreview.metrics.effectiveBaseLabel}
                totalRepaid={heroPreview.metrics.totalRepaid}
                profit={heroPreview.metrics.totalProfit}
                currency={pack.currency}
                lang={lang}
                compact
              />

              <div className="preview-slip-receipt">
                {heroPreview.metrics.breakdownLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`preview-receipt-row ${line.highlight ? 'is-accent' : ''}`}
                  >
                    <span>{line.label}</span>
                    <strong>{formatMoney(line.value, pack.currency)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (phase === 'report') {
    return (
      <BossEmailReport
        pack={pack}
        decisions={decisions}
        reputation={reputation}
        onRestart={startShift}
        onGoHome={() => {
          setPhase('title')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      />
    )
  }

  const lastDecision = decisions[decisions.length - 1]
  const isRevealed = phase === 'round_result'
  const offerWord = isHindi ? 'ऑफर' : 'Offer'

  return (
    <div className="desk-app" data-theme={pack.themeVariant}>
      {/* Quiet Warm-Paper Top Bar */}
      <header className="hud-bar">
        <div className="hud-left">
          <button
            type="button"
            className="hud-logo-btn"
            onClick={() => setPhase('title')}
            title={isHindi ? 'होम स्क्रीन' : 'Back to home'}
          >
            <span className="ledger-mark-bar" aria-hidden="true" />
            <span className="hud-logo-stack">
              <span className="hud-brand-kicker">{pack.brandName}</span>
              <span className="hud-logo">{pack.shopName}</span>
            </span>
          </button>

          <div className="hud-progress">
            <span className="hud-progress-text">
              {ui?.customerWord ?? 'Customer'} {currentScenario.roundNumber}/{pack.scenarios.length}
            </span>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  transform: `scaleX(${currentScenario.roundNumber / pack.scenarios.length})`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="hud-center">
          <div className="profit-ticker">
            <span className="ticker-label">{ui?.shiftProfitLabel ?? 'Total profit'}</span>
            <span className="ticker-amount">{formatMoney(totalProfit, pack.currency)}</span>
          </div>

          <div className="rep-meter" title={ui?.reputationLabel ?? 'Reputation'}>
            <span className="ticker-label">{ui?.reputationLabel ?? 'Reputation'}</span>
            <div className="rep-stars" aria-label={`Reputation ${reputation} out of 5`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={15}
                  strokeWidth={1.5}
                  fill={s <= reputation ? 'currentColor' : 'none'}
                  className={s <= reputation ? 'star-filled' : 'star-empty'}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="hud-right">
          <button
            type="button"
            className={`hud-tool-btn ${showHint ? 'active' : ''}`}
            onClick={() => {
              sound.playClick()
              setShowHint((h) => !h)
            }}
            title={ui?.bossTipBtn ?? 'Boss tip'}
            aria-label={ui?.bossTipBtn ?? 'Boss tip'}
          >
            <StickyNote size={16} strokeWidth={1.5} />
            <span className="hud-btn-text">{ui?.bossTipBtn ?? 'Boss tip'}</span>
          </button>

          <button
            type="button"
            className={`hud-tool-btn ${showCalc ? 'active' : ''}`}
            onClick={() => {
              sound.playClick()
              setShowCalc((c) => !c)
            }}
            title={ui?.calcBtn ?? 'Calculator'}
            aria-label={ui?.calcBtn ?? 'Calculator'}
          >
            <Calculator size={16} strokeWidth={1.5} />
            <span className="hud-btn-text">{ui?.calcBtn ?? 'Calc'}</span>
          </button>

          <button
            type="button"
            className="hud-tool-btn icon-only"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            title={muted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {muted ? <VolumeX size={16} strokeWidth={1.5} /> : <Volume2 size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Main Desk Surface */}
      <main className="desk-main">
        {/* Customer Ledger Card (signature vermilion margin rule on left) */}
        <section className="customer-window-card ledger-accent-left">
          <div className="customer-left">
            <CustomerAvatar appearance={currentScenario.avatar} mood={avatarMood} size={96} />
            <div className="customer-id-block">
              <div className="customer-name">{currentScenario.name}</div>
              <div className="customer-role">{currentScenario.ageRole}</div>
            </div>
          </div>

          <div className="customer-right">
            <div className="customer-meta-row">
              <span className="need-line">
                <span className="need-label">{ui?.wantsLabel ?? 'Need'}:</span>{' '}
                <strong>{formatMoney(currentScenario.amountNeeded, pack.currency)}</strong> ·{' '}
                {currentScenario.needTitle}
              </span>
              <span className="priority-tag">{currentScenario.customerPriorityBadge}</span>
            </div>

            <div className="speech-bubble">
              {isRevealed && selectedOption
                ? selectedOption.customerReaction
                : currentScenario.customerQuote}
            </div>

            {showHint && !isRevealed && (
              <div className="sticky-note">
                <div className="sticky-note-title">
                  <Lightbulb size={16} strokeWidth={1.5} />
                  <span>
                    {pack.bossName} · {ui?.bossTipBtn ?? 'Note'}
                  </span>
                </div>
                <p>{currentScenario.bossStickyNote}</p>
              </div>
            )}
          </div>
        </section>

        {/* Immediate Result Reveal (Kachcha Chittha) */}
        {isRevealed && selectedOption && selectedMetrics && bestForCurrent && lastDecision && (
          <section
            ref={resultBannerRef}
            className={`result-banner ledger-accent-left ${
              lastDecision.hitMaxProfit ? 'result-win' : 'result-miss'
            }`}
            aria-live="polite"
          >
            <div className="result-header">
              <div className="result-status">
                <span
                  className={`result-icon-badge ${
                    lastDecision.hitMaxProfit ? 'is-win' : 'is-miss'
                  }`}
                >
                  {lastDecision.hitMaxProfit ? (
                    <Check size={16} strokeWidth={2} />
                  ) : (
                    <X size={16} strokeWidth={2} />
                  )}
                </span>
                <div>
                  <div className="result-headline">
                    {lastDecision.hitMaxProfit
                      ? ui?.maxProfitHeadline ?? 'Highest profit selected'
                      : ui?.missedProfitHeadline ?? 'Higher-profit deal missed'}
                  </div>
                  <div className="result-sub">
                    {lastDecision.hitMaxProfit ? (
                      isHindi ? (
                        <>
                          {formatMoney(currentScenario.amountNeeded, pack.currency)} के लोन पर{' '}
                          <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> एक्स्ट्रा कमाए
                        </>
                      ) : isHinglish ? (
                        <>
                          {formatMoney(currentScenario.amountNeeded, pack.currency)} ke loan par{' '}
                          <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> extra kamaye
                        </>
                      ) : (
                        <>
                          Earned <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> on{' '}
                          {formatMoney(currentScenario.amountNeeded, pack.currency)}
                        </>
                      )
                    ) : isHindi ? (
                      <>
                        आपको <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> मिले, पर ऑफर{' '}
                        <strong>{bestForCurrent.option.code}</strong> में{' '}
                        <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong> की कमाई थी
                      </>
                    ) : isHinglish ? (
                      <>
                        Aapko <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> mile, par Offer{' '}
                        <strong>{bestForCurrent.option.code}</strong> mein{' '}
                        <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong> ki kamai thi
                      </>
                    ) : (
                      <>
                        Earned <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> vs Offer{' '}
                        <strong>{bestForCurrent.option.code}</strong> at{' '}
                        <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button type="button" className="btn-primary-lg" onClick={handleNextCustomer}>
                <span>
                  {roundIdx + 1 >= pack.scenarios.length
                    ? ui?.clockOutBtn ?? 'View final ledger'
                    : ui?.nextCustomerBtn ?? 'Next customer'}
                </span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* The Primary Data Moment: Borrowed vs Repaid Comparison Bar */}
            <MoneyShockBar
              principal={selectedMetrics.principal}
              baseLabel={selectedMetrics.effectiveBaseLabel}
              totalRepaid={selectedMetrics.totalRepaid}
              profit={selectedMetrics.totalProfit}
              currency={pack.currency}
              lang={lang}
            />

            <div className="result-details-grid">
              <div className="receipt-box">
                <div className="receipt-title">
                  <Receipt size={16} strokeWidth={1.5} />
                  <span>
                    {offerWord} {selectedOption.code} {ui?.receiptTitleSuffix ?? 'receipt'}
                  </span>
                </div>
                {selectedMetrics.breakdownLines.map((line, i) => (
                  <div key={i} className={`receipt-row ${line.highlight ? 'is-highlight' : ''}`}>
                    <span>{line.label}</span>
                    <strong>{formatMoney(line.value, pack.currency)}</strong>
                  </div>
                ))}
                <div className="receipt-row receipt-total">
                  <span>{ui?.customerPaysTotalLabel ?? 'Total repaid'}</span>
                  <strong>{formatMoney(selectedMetrics.totalRepaid, pack.currency)}</strong>
                </div>
              </div>

              <div className="feedback-col">
                <div className="boss-quote-mini">
                  <strong>{pack.bossName}:</strong> {selectedOption.bossReaction}
                </div>
                <p className="outcome-explain">{selectedOption.outcomeExplanation}</p>
                <div className="real-lesson-box">
                  <div className="real-lesson-title">
                    <ShieldCheck size={16} strokeWidth={1.5} />
                    <span>
                      {ui?.realLessonPrefix ?? 'Real lesson'} · {currentScenario.conceptTag}
                    </span>
                  </div>
                  <p>{currentScenario.realWorldLesson}</p>
                  {currentScenario.rbiOrTrustBadge && (
                    <div className="rbi-inline-pill">{currentScenario.rbiOrTrustBadge}</div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3 Printed Loan Offer Slips */}
        <section className="offers-section">
          <div className="offers-header">
            <h2>
              {isRevealed
                ? ui?.compareOffersHeading ?? 'All 3 offers compared'
                : ui?.chooseOfferHeading ?? 'Choose an offer to approve'}
            </h2>
            {!isRevealed && (
              <span className="offers-hint-inline">
                {ui?.goalHint ?? 'Pick the deal with the highest total profit'}
              </span>
            )}
          </div>

          <div className="offers-grid">
            {currentOptionMetrics.map(({ option, metrics }) => (
              <LoanCard
                key={option.id}
                option={option}
                metrics={metrics}
                currency={pack.currency}
                lang={lang}
                ui={ui}
                disabled={isRevealed}
                isSelected={selectedOption?.id === option.id}
                isBestProfit={bestForCurrent?.option.id === option.id}
                revealed={isRevealed}
                onSelect={handleSelectLoan}
              />
            ))}
          </div>
        </section>
      </main>

      {showCalc && <DeskCalculator lang={lang} onClose={() => setShowCalc(false)} />}

      {phase === 'interlude' && activeInterlude && (
        <InterludeModal
          interlude={activeInterlude}
          lang={lang}
          onContinue={handleCloseInterlude}
        />
      )}
    </div>
  )
}

export default App
