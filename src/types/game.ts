export type LoanStructure =
  | {
      kind: 'fixed'
      apr: number // Annual Percentage Rate (reducing balance) as percentage, e.g. 12.5
      termMonths: number
      /** Optional net principal borrowed when upfront cash discount applies (e.g. ₹74k cash price vs ₹80k MRP) */
      principalOverride?: number
      originationFeePct?: number // e.g. 5 means 5% upfront processing fee
      flatUpfrontAddon?: number // e.g. ₹12,000 mandatory bundled insurance
      monthlyAddonFee?: number // recurring junk add-on fee per month
      earlyPayoffMonths?: number // if customer closes loan early
      prepaymentPenalty?: number // flat penalty charged on early payoff
      prepaymentPenaltyPct?: number // % of remaining principal on foreclosure
    }
  | {
      kind: 'flat_rate'
      flatAnnualRate: number // e.g. 10 means 10% flat on full original principal every year
      termMonths: number
      processingFee?: number
    }
  | {
      kind: 'no_cost_emi'
      termMonths: number
      lostCashDiscount: number // upfront bank/cash discount forfeited for "No-Cost EMI"
      processingFee: number
      builtInInterestRatePct: number // hidden interest rate on which 18% GST is still charged
      gstPct: number // typically 18% in India
    }
  | {
      kind: 'loan_app_7day'
      upfrontDeductionPct: number // e.g. 25% cut before disbursal
      rolloverFeePerWeek: number // penalty/extension fee per week
      rolloverWeeks: number // number of weekly rollovers
    }
  | {
      kind: 'monthly_meter_interest'
      monthlyRatePct: number // e.g. 5 means 5% per month (= 60% per year!)
      termMonths: number
    }
  | {
      kind: 'bnpl_late_trap'
      lateFeeFlat: number
      penaltyApr: number
      overdueMonths: number
      cibilDropPoints: number
    }
  | {
      kind: 'gold_bullet'
      apr: number
      termMonths: number
      renewalOrAuctionFee: number
    }
  | {
      kind: 'payday_rollover'
      feePerCycle: number // flat fee per 2-week cycle
      cycleDays: number // typically 14
      expectedCycles: number // initial cycle + rollovers
    }
  | {
      kind: 'deferred_interest'
      promoMonths: number
      deferredApr: number
      customerMonthlyPayment: number
      postPromoApr: number
      postPromoMonths: number
    }
  | {
      kind: 'arm'
      teaserApr: number
      teaserMonths: number
      resetApr: number
      totalMonths: number
    }
  | {
      kind: 'min_payment_card'
      apr: number
      minPaymentPct: number
      minPaymentFloor: number
      simulatedMonths: number
      /** Optional non-capitalized GST % on monthly finance charges (18% per Indian GST & RBI rules) */
      gstOnInterestPct?: number
    }
  | {
      kind: 'balloon_interest_only'
      apr: number
      interestOnlyMonths: number
      refinanceFee: number
    }

export interface LoanOption {
  id: string
  code: 'A' | 'B' | 'C'
  title: string
  badge: string
  tagline: string
  structure: LoanStructure
  /** Highlighted headline payment text shown prominently on the card */
  displayPaymentLabel: string
  /** Fine print bullet points shown on the contract slip */
  finePrint: string[]
  /** Ultra-short 2-3 bullets for 9:16 YouTube Shorts vertical cards */
  shortsBullets?: string[]
  /** How shady this offer feels to the customer's trust/reputation (-2 to +1) */
  reputationDelta: number
  /** Customer's immediate reaction quote when handed this contract */
  customerReaction: string
  /** Boss reaction if the player picks this option */
  bossReaction: string
  /** Short explanation of how the math/trap played out */
  outcomeExplanation: string
}

export type LangCode = 'hi' | 'hinglish' | 'en'

export interface ComputedLoanMetrics {
  principal: number
  /** Optional base comparison amount (e.g. cash price after discount, or actual cash disbursed in hand) */
  effectiveBaseLabel?: string
  headlineMonthlyPayment: number
  totalRepaid: number
  totalProfit: number // Interest + all fees / hidden costs
  effectiveTotalMultiplier: number // totalRepaid / principal
  breakdownLines: { label: string; value: number; highlight?: boolean }[]
}

export interface AvatarAppearance {
  skinTone: string
  hairColor: string
  hairStyle: 'short' | 'bob' | 'curly' | 'bun' | 'bald' | 'spiky' | 'wave' | 'cap' | 'silver'
  shirtColor: string
  accentColor: string
  glasses?: boolean
  facialHair?: 'beard' | 'mustache' | 'none'
  bindi?: boolean
}

export interface ShortsScriptGuide {
  hook0to3s: string
  dilemma3to14s: string
  twistReveal20to36s: string
  bachavMantra36to48s: string
  commentBait: string
}

export interface CustomerScenario {
  id: string
  roundNumber: number
  name: string
  ageRole: string
  needTitle: string
  amountNeeded: number
  customerQuote: string
  /** Punchy 1-line hook specifically sized for 9:16 Shorts screen */
  shortsHookLine?: string
  customerPriorityBadge: string
  bossStickyNote: string
  conceptTag: string
  realWorldLesson: string
  borrowerDefenseTip: string
  rbiOrTrustBadge?: string
  shortsScript?: ShortsScriptGuide
  avatar: AvatarAppearance
  options: [LoanOption, LoanOption, LoanOption]
}

export interface BossInterlude {
  afterRound: number
  senderName: string
  senderTitle: string
  subject: string
  body: string
  unlockedFeature: string
}

export interface CurrencyFormat {
  code: string
  symbol: string
  locale: string
}

export interface PackUiLabels {
  eyebrowBadge: string
  shopSubBanner: string
  clockInBtn: string
  shortsStudioBtn: string
  shiftProfitLabel: string
  reputationLabel: string
  customerWord: string
  bossTipBtn: string
  calcBtn: string
  wantsLabel: string
  chooseOfferHeading: string
  compareOffersHeading: string
  goalHint: string
  stampOfferPrefix: string
  approvedStampText: string
  finePrintHeader: string
  totalPaidLabel: string
  yourProfitLabel: string
  maxProfitPill: string
  maxProfitHeadline: string
  missedProfitHeadline: string
  nextCustomerBtn: string
  clockOutBtn: string
  realLessonPrefix: string
  receiptTitleSuffix: string
  customerPaysTotalLabel: string
  reportTopbarTitle: string
  reportBrandStamp: string
  playAgainBtn: string
  printBtn: string
  survivalHeading: string
  survivalIntro: string
  ledgerHeading: string
  rule1Title: string
  rule1Body: string
  rule2Title: string
  rule2Body: string
  rule3Title: string
  rule3Body: string
}

export interface GamePack {
  id: string
  family: 'india' | 'us'
  languageLabel: string
  name: string
  brandName: string
  subtitle: string
  locale: string
  currency: CurrencyFormat
  shopName: string
  bossName: string
  bossEmail: string
  introTagline: string
  themeVariant: 'desi-ledger' | 'classic-green'
  ui?: Partial<PackUiLabels>
  scenarios: CustomerScenario[]
  interludes: BossInterlude[]
}

export interface RoundDecision {
  scenarioId: string
  roundNumber: number
  customerName: string
  needTitle: string
  conceptTag: string
  amountNeeded: number
  chosenOptionId: string
  chosenOptionCode: 'A' | 'B' | 'C'
  chosenOptionTitle: string
  chosenProfit: number
  chosenTotalRepaid: number
  maxProfit: number
  maxProfitOptionCode: 'A' | 'B' | 'C'
  maxProfitOptionTitle: string
  hitMaxProfit: boolean
  reputationDelta: number
  realWorldLesson: string
}
