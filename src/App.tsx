import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Lightbulb,
  Play,
  ShieldAlert,
  Star,
  StickyNote,
  TrendingUp,
  Volume2,
  VolumeX,
  XCircle,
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

  // Keep <html lang> and <title> in sync with active pack
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : lang === 'hinglish' ? 'en-IN' : 'en-US'
    document.title = `${pack.brandName} × ${pack.shopName}`
  }, [lang, pack.brandName, pack.shopName])

  // Secret Creator Shortcuts: Ctrl+Shift+Y or Alt+Shift+S toggles 9:16 YouTube Shorts Studio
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

  // Auto-scroll to Result Banner on mobile/small viewports when an offer is stamped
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

  // 9:16 YouTube Shorts Creator Studio Mode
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

  // Title Screen (Primary CTA positioned above the fold for Mobile 390px!)
  if (phase === 'title') {
    return (
      <div className="title-shell" data-theme={pack.themeVariant}>
        <div className="title-card">
          {/* Language / Pack Switcher */}
          <div className="pack-switcher-bar" role="group" aria-label="Language & Scenario Pack">
            {AVAILABLE_PACKS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === pack.id}
                className={`pack-switch-btn ${p.id === pack.id ? 'active' : ''}`}
                onClick={() => handleSelectPack(p.id)}
              >
                {p.family === 'india' ? '🇮🇳 ' : '🇺🇸 '}
                {p.languageLabel}
              </button>
            ))}
          </div>

          <div className="title-eyebrow">
            <span className="pill-badge">{ui?.eyebrowBadge ?? 'EDUCATIONAL LOAN TRAP SIMULATOR'}</span>
            <span className="pill-badge pill-pack">{pack.brandName}</span>
          </div>

          <div className="neon-sign" onClick={handleSecretSignTap}>
            <div className="neon-sub">{ui?.shopSubBanner ?? 'FAST CASH • ZERO QUESTIONS'}</div>
            <h1 className="neon-title">{pack.shopName}</h1>
          </div>

          <p className="title-tagline">{pack.introTagline}</p>

          {/* Primary CTA ABOVE the 3 rule cards so mobile viewers see Play immediately! */}
          <div className="title-actions">
            <button type="button" className="btn-primary-xl" onClick={startShift}>
              <Play size={20} fill="currentColor" />{' '}
              {ui?.clockInBtn ?? `Clock In & Start Shift (${pack.scenarios.length} Customers)`}
            </button>
          </div>

          <div className="title-rules-grid">
            <div className="rule-box">
              <div className="rule-num">01</div>
              <div>
                <strong>{ui?.rule1Title ?? 'Read the Borrower'}</strong>
                <p>
                  {ui?.rule1Body ??
                    'Listen to what each customer cares about (low monthly payment, fast cash, early payoff).'}
                </p>
              </div>
            </div>
            <div className="rule-box">
              <div className="rule-num">02</div>
              <div>
                <strong>{ui?.rule2Title ?? 'Pick the Most Profitable Loan'}</strong>
                <p>
                  {ui?.rule2Body ??
                    'Choose between Offers A, B, or C to extract the highest total interest & fees.'}
                </p>
              </div>
            </div>
            <div className="rule-box">
              <div className="rule-num">03</div>
              <div>
                <strong>{ui?.rule3Title ?? 'Learn the Real-World Trap'}</strong>
                <p>
                  {ui?.rule3Body ??
                    'Every deal reveals the exact math behind predatory lending so you never fall for it IRL.'}
                </p>
              </div>
            </div>
          </div>

          <div className="title-footnote">
            {pack.brandName} × {pack.shopName} • {pack.subtitle}
          </div>
        </div>
      </div>
    )
  }

  // Final Clock-Out Report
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
  const offerWord = isHindi ? 'ऑफर' : 'OFFER'

  return (
    <div className="desk-app" data-theme={pack.themeVariant}>
      {/* Top HUD Bar */}
      <header className="hud-bar">
        <div className="hud-left">
          <button
            type="button"
            className="hud-logo-btn"
            onClick={() => setPhase('title')}
            title="Back to Title Screen"
          >
            <span className="hud-brand-kicker">{pack.brandName}</span>
            <span className="hud-logo">{pack.shopName}</span>
          </button>
          <div className="hud-progress">
            {ui?.customerWord ?? 'Customer'} <strong>{currentScenario.roundNumber}</strong> /{' '}
            {pack.scenarios.length}
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${(currentScenario.roundNumber / pack.scenarios.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="hud-center">
          <div className="profit-ticker">
            <span className="ticker-label">{ui?.shiftProfitLabel ?? 'SHIFT PROFIT'}</span>
            <span className="ticker-amount">{formatMoney(totalProfit, pack.currency)}</span>
          </div>

          <div className="rep-meter" title={ui?.reputationLabel ?? 'Shop Reputation'}>
            <span className="ticker-label">{ui?.reputationLabel ?? 'REPUTATION'}</span>
            <div className="rep-stars" aria-label={`Reputation ${reputation} out of 5`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={15}
                  fill={s <= reputation ? '#F5B700' : 'none'}
                  color={s <= reputation ? '#F5B700' : '#64748B'}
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
            title={ui?.bossTipBtn ?? 'Boss Tip'}
            aria-label={ui?.bossTipBtn ?? 'Boss Tip'}
          >
            <StickyNote size={16} />
            <span className="hud-btn-text">{ui?.bossTipBtn ?? 'Boss Tip'}</span>
          </button>

          <button
            type="button"
            className={`hud-tool-btn ${showCalc ? 'active' : ''}`}
            onClick={() => {
              sound.playClick()
              setShowCalc((c) => !c)
            }}
            title={ui?.calcBtn ?? 'Calc'}
            aria-label={ui?.calcBtn ?? 'Calc'}
          >
            <Calculator size={16} />
            <span className="hud-btn-text">{ui?.calcBtn ?? 'Calc'}</span>
          </button>

          <button
            type="button"
            className="hud-tool-btn icon-only"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            title={muted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </header>

      {/* Main Desk Surface */}
      <main className="desk-main">
        {/* Customer Counter Stage */}
        <section className="customer-window-card">
          <div className="customer-left">
            <CustomerAvatar appearance={currentScenario.avatar} mood={avatarMood} size={116} />
            <div className="customer-id-badge">
              <div className="customer-name">{currentScenario.name}</div>
              <div className="customer-role">{currentScenario.ageRole}</div>
            </div>
          </div>

          <div className="customer-right">
            <div className="customer-meta-tags">
              <span className="need-pill">
                {ui?.wantsLabel ?? 'WANTS:'}{' '}
                <strong>{formatMoney(currentScenario.amountNeeded, pack.currency)}</strong> •{' '}
                {currentScenario.needTitle}
              </span>
              <span className="priority-pill">{currentScenario.customerPriorityBadge}</span>
            </div>

            <div className="speech-bubble">
              {isRevealed && selectedOption
                ? selectedOption.customerReaction
                : currentScenario.customerQuote}
            </div>

            {showHint && !isRevealed && (
              <div className="sticky-note">
                <div className="sticky-note-title">
                  <Lightbulb size={14} /> {pack.bossName} — {ui?.bossTipBtn ?? 'STICKY NOTE'}
                </div>
                <p>{currentScenario.bossStickyNote}</p>
              </div>
            )}
          </div>
        </section>

        {/* Immediate Result Banner */}
        {isRevealed && selectedOption && selectedMetrics && bestForCurrent && lastDecision && (
          <section
            ref={resultBannerRef}
            className={`result-banner ${lastDecision.hitMaxProfit ? 'result-win' : 'result-miss'}`}
            aria-live="polite"
          >
            <div className="result-header">
              <div className="result-status">
                {lastDecision.hitMaxProfit ? (
                  <>
                    <CheckCircle2 size={24} />
                    <div>
                      <div className="result-headline">
                        {ui?.maxProfitHeadline ?? 'MAX PROFIT EXTRACTED!'}
                      </div>
                      <div className="result-sub">
                        {isHindi
                          ? `${formatMoney(currentScenario.amountNeeded, pack.currency)} के लोन पर +${formatMoney(selectedMetrics.totalProfit, pack.currency)} का मुनाफ़ा!`
                          : isHinglish
                            ? `${formatMoney(currentScenario.amountNeeded, pack.currency)} ke loan par +${formatMoney(selectedMetrics.totalProfit, pack.currency)} ka munafa!`
                            : `You earned +${formatMoney(selectedMetrics.totalProfit, pack.currency)} on a ${formatMoney(currentScenario.amountNeeded, pack.currency)} loan!`}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle size={24} />
                    <div>
                      <div className="result-headline">
                        {ui?.missedProfitHeadline ?? 'YOU LEFT MONEY ON THE TABLE!'}
                      </div>
                      <div className="result-sub">
                        {isHindi ? (
                          <>
                            तुम्हें <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> मिले, पर ऑफर{' '}
                            <strong>{bestForCurrent.option.code}</strong> से{' '}
                            <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong> की कमाई होती!
                          </>
                        ) : isHinglish ? (
                          <>
                            Tumhe <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong> mile, par Offer{' '}
                            <strong>{bestForCurrent.option.code}</strong> se{' '}
                            <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong> ki kamai hoti!
                          </>
                        ) : (
                          <>
                            You earned <strong>+{formatMoney(selectedMetrics.totalProfit, pack.currency)}</strong>, but Offer{' '}
                            <strong>{bestForCurrent.option.code}</strong> would have made{' '}
                            <strong>+{formatMoney(bestForCurrent.metrics.totalProfit, pack.currency)}</strong>!
                          </>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <button type="button" className="btn-next-customer" onClick={handleNextCustomer}>
                {roundIdx + 1 >= pack.scenarios.length
                  ? ui?.clockOutBtn ?? 'Clock Out & View Boss Email'
                  : ui?.nextCustomerBtn ?? 'Next Customer'}
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Visual Borrowed vs Repaid Magnitude Shock Bar */}
            <MoneyShockBar
              principal={selectedMetrics.principal}
              baseLabel={selectedMetrics.effectiveBaseLabel}
              totalRepaid={selectedMetrics.totalRepaid}
              profit={selectedMetrics.totalProfit}
              currency={pack.currency}
              lang={lang}
            />

            <div className="result-details-grid">
              {/* Math receipt */}
              <div className="receipt-box">
                <div className="receipt-title">
                  <TrendingUp size={14} /> {offerWord} {selectedOption.code}{' '}
                  {ui?.receiptTitleSuffix ?? 'RECEIPT'}
                </div>
                {selectedMetrics.breakdownLines.map((line, i) => (
                  <div key={i} className={`receipt-row ${line.highlight ? 'is-highlight' : ''}`}>
                    <span>{line.label}</span>
                    <strong>{formatMoney(line.value, pack.currency)}</strong>
                  </div>
                ))}
                <div className="receipt-row receipt-total">
                  <span>{ui?.customerPaysTotalLabel ?? 'Customer Pays Total'}</span>
                  <strong>{formatMoney(selectedMetrics.totalRepaid, pack.currency)}</strong>
                </div>
              </div>

              {/* Boss reaction + Real-world takeaway */}
              <div className="feedback-col">
                <div className="boss-quote-mini">
                  <strong>{pack.bossName}:</strong> {selectedOption.bossReaction}
                </div>
                <div className="outcome-explain">{selectedOption.outcomeExplanation}</div>
                <div className="real-lesson-box">
                  <div className="real-lesson-title">
                    <ShieldAlert size={15} /> {ui?.realLessonPrefix ?? 'REAL-WORLD LESSON'}:{' '}
                    {currentScenario.conceptTag}
                  </div>
                  <p>{currentScenario.realWorldLesson}</p>
                  {currentScenario.rbiOrTrustBadge && (
                    <div className="rbi-inline-pill">✓ {currentScenario.rbiOrTrustBadge}</div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3 Loan Option Slips */}
        <section className="offers-section">
          <div className="offers-header">
            <h2>
              {isRevealed
                ? ui?.compareOffersHeading ?? 'All 3 Loan Contracts Compared'
                : ui?.chooseOfferHeading ?? 'Choose Which Loan Contract to Slide Under the Glass:'}
            </h2>
            {!isRevealed && (
              <span className="offers-hint-inline">
                {ui?.goalHint ?? 'Goal: Pick the deal with the HIGHEST TOTAL PROFIT for the shop'}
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

      {/* Optional Desk Calculator */}
      {showCalc && <DeskCalculator lang={lang} onClose={() => setShowCalc(false)} />}

      {/* Mid-Shift Boss Interlude Modal */}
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
