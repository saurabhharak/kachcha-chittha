import type { BossInterlude, GamePack, PackUiLabels, ShortsScriptGuide } from '../types/game'
import { indiaJhatpatHindiPack } from './indiaJhatpatPack'

const HINGLISH_UI_LABELS: PackUiLabels = {
  eyebrowBadge: 'Kachcha Chittha',
  shopSubBanner: '2 minute mein manzoori, 2 saal ki majboori',
  clockInBtn: 'Duty shuru karein (10 cases)',
  shortsStudioBtn: '9:16 Studio',
  shiftProfitLabel: 'Kul munafa',
  reputationLabel: 'Dukaan ki saakh',
  customerWord: 'Customer',
  bossTipBtn: 'Boss ki parchi',
  calcBtn: 'Calculator',
  wantsLabel: 'Zaroorat',
  chooseOfferHeading: 'Counter se kaun-sa offer manzoor karenge',
  compareOffersHeading: 'Teeno offers ki tulna',
  goalHint: 'Goal: Jhatpat Finance ke liye sabse zyada munafe wala deal chunein',
  stampOfferPrefix: 'Manzoor karein — Offer',
  approvedStampText: 'Manzoor',
  finePrintHeader: 'Contract terms',
  totalPaidLabel: 'Customer ne total diya',
  yourProfitLabel: 'Kul extra vasooli',
  maxProfitPill: 'Highest profit',
  maxProfitHeadline: 'Sabse zyada munafa chuna',
  missedProfitHeadline: 'Zyada munafe wala offer chhoot gaya',
  nextCustomerBtn: 'Agla customer',
  clockOutBtn: 'Duty khatam — Bahi-khaata dekhein',
  realLessonPrefix: 'Kachcha Chittha',
  receiptTitleSuffix: 'ki raseed',
  customerPaysTotalLabel: 'Total wapsi',
  reportTopbarTitle: 'Bahi-khaata report',
  reportBrandStamp: 'Kachcha Chittha',
  playAgainBtn: 'Phir se khelein',
  printBtn: 'Print / PDF',
  survivalHeading: 'Bachav ke 10 niyam',
  survivalIntro:
    'Abhi aapne lender ki taraf se khel dekha. Real life mein khud ko bachane ke liye yeh 10 niyam yaad rakhein:',
  ledgerHeading: 'Pura bahi-khaata: har case ka asli hisaab',
  rule1Title: 'Customer ki zaroorat padhein',
  rule1Body: 'Har customer kya chahta hai — chhoti EMI, turant cash ya 0% deal — dhyaan se dekhein',
  rule2Title: 'Sabse zyada munafa chunein',
  rule2Body: 'A, B ya C mein se woh offer manzoor karein jismein Jhatpat Finance ki kamai sabse zyada ho',
  rule3Title: 'Asli ganit samjhein',
  rule3Body: 'Har deal ke baad asli raseed aur bachav niyam dekhein taaki real life mein na phansein',
}

const HINGLISH_INTERLUDES: BossInterlude[] = [
  {
    afterRound: 3,
    senderName: 'Boss Tiwari',
    senderTitle: 'Branch Head, Jhatpat Finance',
    subject: 'Shabaash! Ab bade traps kholne ka waqt aa gaya hai.',
    body: 'No-Cost EMI, Flat Rate aur 7-day apps toh bas shuruat thi! Agle 3 customers mein asli khel shuru hoga—Credit Card ka Minimum Due, 30-saal Home Loan aur 5%/month Meter Byaaj. Yaad rakho: customer chhoti EMI dekhta hai, tum total munafa dekho!',
    unlockedFeature: 'UNLOCKED: Credit Card Trap, Home Loan Tenure & Meter Byaaj',
  },
  {
    afterRound: 6,
    senderName: 'Boss Tiwari',
    senderTitle: 'Branch Head, Jhatpat Finance',
    subject: 'Promotion Mubarak! Ab VIP Counter sambhalo.',
    body: 'Tum toh pakke khiladi nikle! Aakhiri 4 customers mein hidden processing fees, mandatory loan insurance, BNPL ka CIBIL jhatka aur Bullet Gold Loan hai. Dekhte hain kitna Kachcha Chittha kholte ho!',
    unlockedFeature: 'UNLOCKED: Foreclosure Penalty, BNPL, Bullet Gold Loan & Fee Stacking',
  },
]

interface OptionHinglish {
  title: string
  badge: string
  tagline: string
  displayPaymentLabel: string
  finePrint: string[]
  shortsBullets: string[]
  customerReaction: string
  bossReaction: string
  outcomeExplanation: string
}

interface ScenarioHinglish {
  name: string
  ageRole: string
  needTitle: string
  customerQuote: string
  shortsHookLine: string
  customerPriorityBadge: string
  bossStickyNote: string
  conceptTag: string
  realWorldLesson: string
  borrowerDefenseTip: string
  rbiOrTrustBadge: string
  shortsScript: ShortsScriptGuide
  options: [OptionHinglish, OptionHinglish, OptionHinglish]
}

const hinglishOverrides: Record<string, ScenarioHinglish> = {
  'in-ep1-nocost-emi': {
    name: 'Raju Verma',
    ageRole: '22 • College Student',
    needTitle: 'Naya iPhone Lena Hai',
    customerQuote:
      '"Bhaiya, ₹80,000 ka iPhone lena hai! Agar 0% No-Cost EMI mil jaye toh maza aa jaye—ek rupaya extra nahi dena padega na?"',
    shortsHookLine: '₹80,000 ka iPhone "0% No-Cost EMI" pe — sach mein ₹0 extra?!',
    customerPriorityBadge: '0% No-Cost EMI ka deewana',
    bossStickyNote:
      'Asli trick: "No-Cost EMI" mein ₹6,000 instant cash discount gayab ho jata hai, upar se processing fee + built-in interest pe 18% GST alag kat-ta hai!',
    conceptTag: 'No-Cost EMI Ka Sach',
    realWorldLesson:
      '"0% No-Cost EMI" free nahi hoti! Cash discount chala jata hai, processing fee lagti hai, aur built-in interest par 18% GST bhi customer bharta hai.',
    borrowerDefenseTip:
      'No-Cost EMI se pehle hamesha pucho: "Full payment pe kitna cash discount hai?" Discount + fee + GST jodkar asli cost gino.',
    rbiOrTrustBadge: 'RBI Tip: Total cost aur GST pehle check karo',
    shortsScript: {
      hook0to3s: '₹80,000 ke iPhone par "0% No-Cost EMI" — kya sach mein ₹0 extra lagta hai?',
      dilemma3to14s:
        'Main hoon Jhatpat Finance se! Raju aaya hai ₹80,000 MRP wala iPhone lene (cash discount ke baad ₹74,000). Offer A: 6-Month Bank Loan (12%). Offer B: 0% No-Cost EMI. Offer C: 12-Month Direct Loan (14%). Sabse zyada vasooli kisme hogi? 3... 2... 1... comment karo!',
      twistReveal20to36s:
        'Lagta hai 0% free hai—par yahi sabse bada jaal hai! Cash price ₹74,000 tha—No-Cost EMI mein ₹6,000 discount gaya, ₹2,359 fee+GST aur built-in interest pe ₹1,105 GST alag—total ₹83,464 chukaye, yaani ₹9,464 extra (~23.6% APR)!',
      bachavMantra36to48s:
        'Bachav Mantra: Agli baar "No-Cost EMI" dekho toh cash discount + fee + GST zaroor jodo—warna 0% bolkar ~24% APR jitni keemat lagti hai!',
      commentBait: 'Kya aapne bhi kabhi No-Cost EMI par phone liya hai? Comment mein batao!',
    },
    options: [
      {
        title: '6-Month Direct Bank Loan',
        badge: '12% • ₹6k Cash Discount',
        tagline: '₹74,000 cash price par saaf 12% loan',
        displayPaymentLabel: '/mo (6 mos)',
        finePrint: ['₹6,000 cash discount kept (loan only ₹74,000)', '12% yearly Reducing rate', '₹0 processing fee'],
        shortsBullets: ['₹74k pe 12% rate', '₹0 processing fee'],
        customerReaction: '"₹6,000 discount bhi mil gaya aur 6 mahine mein loan khatam!"',
        bossReaction: '"Sirf ₹2,611 byaaj?! Jab customer khud 0% maang raha tha, No-Cost EMI kyun nahi diya?!"',
        outcomeExplanation: '₹74,000 cash price par 6-month 12% loan sirf ₹2,611 interest banata hai (total ₹76,611)—No-Cost EMI (₹83,464) se ₹6,853 sasta!',
      },
      {
        title: '0% No-Cost EMI!*',
        badge: '0% Byaaj* • Hidden Trap',
        tagline: '*Cash discount gayab + fee + 18% GST extra',
        displayPaymentLabel: '/mo ("0%" EMI!)',
        finePrint: [
          '₹6,000 instant cash discount forfeited',
          '₹1,999 processing fee + 18% GST',
          '18% GST on built-in bank interest every month',
        ],
        shortsBullets: ['₹6,000 cash discount gone', '₹1,999 fee + 18% GST'],
        customerReaction: '"Wah! ₹6,667/month aur 0% interest! Turant pack kar do bhaiya!"',
        bossReaction: '"Kamaal kar diya! Customer khush gaya aur ₹74,000 cash price ke mukable ₹9,464 extra vasool liye!"',
        outcomeExplanation: 'Cash price ₹74,000 tha—No-Cost EMI mein total ₹83,464 dene pade (₹6,000 discount + ₹2,359 fee/GST + ₹1,105 GST = ₹9,464 extra)!',
      },
      {
        title: '12-Month Direct Loan',
        badge: '14% • ₹6k Cash Discount',
        tagline: '₹74,000 cash price par 14% loan (discount kept)',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['₹6,000 cash discount kept (loan only ₹74,000)', '14% yearly Reducing rate', '₹0 processing fee'],
        shortsBullets: ['₹74k pe 14% rate', '₹0 processing fee'],
        customerReaction: '"₹6,644/month—are yeh toh No-Cost EMI se bhi kam kisht hai!"',
        bossReaction: '"₹5,731 theek hai, par 0% No-Cost EMI mein ₹9,464 extra nikalta!"',
        outcomeExplanation: '₹74,000 par seedha 14% loan (total ₹79,731) bhi "0% No-Cost EMI" (total ₹83,464) se ₹3,733 sasta pada!',
      },
    ],
  },
  'in-ep2-flat-vs-reducing': {
    name: 'Ramesh Yadav',
    ageRole: '31 • Delivery Rider',
    needTitle: '₹1 Lakh Ki Nayi Bike',
    customerQuote:
      '"Bhaiya, delivery ke liye bike chahiye. Sabse kam interest rate wala loan de do—10% mil jaye toh best hai!"',
    shortsHookLine: '10% Byaaj vs 16% Byaaj — kaun-sa loan zyada mehenga hai? 90% galat batate hain!',
    customerPriorityBadge: 'Kam % dekhkar sign karega',
    bossStickyNote:
      'Magic trick: 10% FLAT rate poore 3 saal tak pure ₹1,00,000 par lagta hai! Asli rate ~18% Reducing hoti hai—16% Reducing se bhi zyada mehenga!',
    conceptTag: 'Flat Rate vs Reducing Rate',
    realWorldLesson:
      '10% Flat dekhne mein 16% Reducing se sasta lagta hai, par Flat rate mein balance ghatne par bhi byaaj poore amount pe chalta hai (~18% effective!).',
    borrowerDefenseTip:
      'Bike ya personal loan lete waqt hamesha pucho: "Flat Rate hai ya Reducing Rate?" Sirf APR/Reducing compare karo.',
    rbiOrTrustBadge: 'RBI KFS mein hamesha asli APR likha hota hai',
    shortsScript: {
      hook0to3s: '10% byaaj aur 16% byaaj — inmein se kaun-sa loan zyada mehenga hai? 90% log galat jawab dete hain!',
      dilemma3to14s:
        'Ramesh ko chahiye ₹1 Lakh ki bike. Offer A: 10% Flat rate. Offer B: 16% Reducing rate. Offer C: 13% Reducing rate. Jhatpat Finance ki sabse zyada kamai kisme hogi? 3... 2... 1... comment karo!',
      twistReveal20to36s:
        'Agar aapne 16% socha toh aap bhi phans gaye! 16% Reducing mein balance ghatne par byaaj ghat-ta hai—kul ₹26,565. Par 10% Flat mein poore ₹1 Lakh pe 3 saal byaaj chalta hai—₹30,000 byaaj + ₹2,500 file charge = ₹32,500!',
      bachavMantra36to48s:
        'Bachav Mantra: Bike ya personal loan mein kabhi "Flat Rate" dekhkar khush mat hona—hamesha Reducing Rate ya RBI ka KFS pucho!',
      commentBait: 'Sach batana—pehle tumne A socha tha ya B? Comment karo!',
    },
    options: [
      {
        title: 'Dhamaka 10% Flat Bike Loan',
        badge: '10% FLAT • 3 Yrs',
        tagline: 'Sunne mein sirf 10%! (Asli rate ~18%)',
        displayPaymentLabel: '/mo (36 mos)',
        finePrint: [
          '10% FLAT interest on full ₹1L for all 3 yrs',
          'Interest NEVER drops as principal shrinks',
          '₹2,500 file/processing charge extra',
        ],
        shortsBullets: ['10% FLAT (full ₹1L pe)', '₹2,500 file charge'],
        customerReaction: '"Sirf 10%?! Bank wale toh 16% maang rahe the—yahi final karo!"',
        bossReaction: '"Balle-balle! 10% sunke pighal gaya—asli kamai ₹32,500 hui, 16% wale se bhi zyada!"',
        outcomeExplanation: '10% Flat pe 3 saal mein ₹30,000 byaaj + ₹2,500 file charge = ₹32,500—16% Reducing (₹26,565) se ₹6,000 zyada!',
      },
      {
        title: 'Bank 16% Reducing Loan',
        badge: '16% Reducing • 3 Yrs',
        tagline: '16% sunne mein zyada, par ghatte balance par',
        displayPaymentLabel: '/mo (36 mos)',
        finePrint: ['16% yearly Reducing Balance', 'Principal & interest shrink every EMI', '₹0 file charge'],
        shortsBullets: ['16% Reducing Balance', 'Har mahine balance ghat-ta hai'],
        customerReaction: '"16% thoda zyada lag raha hai, chalo kaam chal jayega."',
        bossReaction: '"Dhokha kha gaye! 16% Reducing se zyada kamai toh 10% Flat mein thi!"',
        outcomeExplanation: 'Reducing Balance mein har EMI ke saath mool dhan ghat-ta hai—isliye 16% Reducing bhi 10% Flat se sasta padta hai!',
      },
      {
        title: '13% Clean Bike Loan',
        badge: '13% Reducing • 3 Yrs',
        tagline: 'Sabse sasta aur clean bank loan',
        displayPaymentLabel: '/mo (36 mos)',
        finePrint: ['13% yearly Reducing Balance', '₹0 processing fee', 'Lowest total cost'],
        shortsBullets: ['13% Reducing Balance', '₹0 processing fee'],
        customerReaction: '"Are wah, ₹3,369/month aur zero hidden charge!"',
        bossReaction: '"Itni dariyadili?! Tum ₹11,202 ka munafa chhod aaye!"',
        outcomeExplanation: '13% Reducing par total byaaj ₹21,298 banta hai—10% Flat + file charge (₹32,500) se ₹11,202 sasta.',
      },
    ],
  },
  'in-ep3-loan-app-7day': {
    name: 'Sunita Devi',
    ageRole: '42 • Homemaker',
    needTitle: 'Hospital Emergency Bill',
    customerQuote:
      '"Bete ke ilaaj ke liye aaj raat ₹10,000 chahiye. Banks band hain—bina paperwork turant paisa dilwa do!"',
    shortsHookLine: '₹10,000 ka "7-Day Instant Loan App" — haath mein ₹7,500, wapas ₹17,500!',
    customerPriorityBadge: 'Aaj raat turant cash chahiye',
    bossStickyNote:
      '7-day instant loan apps pehle hi 25% kaat ke sirf ₹7,500 dete hain, aur 7 din mein ₹10,000 wapas na karne par har hafte ₹1,500 penalty thokte hain!',
    conceptTag: '7-Day Instant Loan App Trap',
    realWorldLesson:
      'Predatory 7-day loan apps 25–30% upfront kaat lete hain (₹7,500 haath mein dekar ₹17,500 vasoolte hain!) aur harassment se phansa dete hain.',
    borrowerDefenseTip:
      'Kisi bhi loan app se pehle check karo ki woh RBI-registered Bank/NBFC hai ya nahi—aur kabhi contacts/gallery permission mat do.',
    rbiOrTrustBadge: 'RBI website par NBFC ka naam zaroor check karo',
    shortsScript: {
      hook0to3s: '₹10,000 ka loan liya, account mein aaye sirf ₹7,500 — aur wapas dene pade ₹17,500! Kaise?',
      dilemma3to14s:
        'Sunita ji ko hospital ke liye aaj raat ₹10,000 chahiye. Offer A: Bank Micro Loan. Offer B: NBFC 12-Month Loan. Offer C: "7-Day Instant App". Sabse zyada kamai kahan hogi? 3... 2... 1...',
      twistReveal20to36s:
        'Offer C mein pehle hi ₹2,500 cut gaye—haath mein aaye sirf ₹7,500! 7 din mein ₹10,000 nahi chuka payi toh 5 hafte ₹1,500/week penalty (₹7,500) judi—total ₹17,500 chukane pade, yaani ₹10,000 (133%) profit!',
      bachavMantra36to48s:
        'Bachav Mantra: 7-day anjaan loan apps se door raho! Hamesha RBI-registered bank ya NBFC hi chuno.',
      commentBait: 'Kya aapke phone par bhi aise instant loan app ke messages aate hain? Comment karo!',
    },
    options: [
      {
        title: 'Bank Micro Loan',
        badge: '6 Mos • 16% APR',
        tagline: '6 aasaan EMIs, zero harassment',
        displayPaymentLabel: '/mo (6 mos)',
        finePrint: ['16% yearly interest', 'Full ₹10,000 credited', 'Zero hidden cut'],
        shortsBullets: ['16% yearly interest', 'Full ₹10,000 credited'],
        customerReaction: '"₹1,745/month aaram se bhar doongi bhaiya, thank you!"',
        bossReaction: '"Sirf ₹472 munafa?! Tumne toh charity khol li!"',
        outcomeExplanation: 'Bank ka 6-month loan sirf ₹472 interest mein nipat jata hai.',
      },
      {
        title: 'NBFC 12-Mo Personal Loan',
        badge: '12 Mos • 32% APR',
        tagline: 'Zyada rate, par poore 12 mahine ka time',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['32% yearly Reducing rate', '12 easy EMIs', 'RBI-registered NBFC'],
        shortsBullets: ['32% yearly rate', '12 easy EMIs'],
        customerReaction: '"32% mehenga hai, par EMI chhoti hai toh sambhal loongi."',
        bossReaction: '"₹1,817 theek hai—par 7-day app ne poore ₹10,000 nichod liye hote!"',
        outcomeExplanation: '32% saalana loan bhi 7-day loan app se 5 guna sasta padta hai!',
      },
      {
        title: '7-Day Superfast App Loan',
        badge: '7 Days • Rollover Trap',
        tagline: '2 min mein cash! 25% upfront cut + weekly penalty',
        displayPaymentLabel: 'penalty per week',
        finePrint: [
          '25% (₹2,500) deducted upfront—only ₹7,500 in hand!',
          'Full ₹10,000 demanded back in 7 days',
          '₹1,500/week rollover penalty (5 weeks)',
        ],
        shortsBullets: ['25% cut upfront (₹7,500 cash)', '₹1,500/week late penalty'],
        customerReaction: '"₹10,000 approve hue par ₹7,500 hi aaye... 7 din mein poora kaise bharoon?!"',
        bossReaction: '"₹7,500 haath mein dekar ₹17,500 vasool liye—poore ₹10,000 (133%) profit!"',
        outcomeExplanation: '₹2,500 pehle kata (₹7,500 haath mein mila) aur ₹10,000 + ₹7,500 penalty = ₹17,500 wapas karne pade—₹10,000 extra!',
      },
    ],
  },
  'in-ep4-credit-card-min-due': {
    name: 'Amit Sharma',
    ageRole: '25 • First Job (₹28k/mo)',
    needTitle: '₹40,000 Credit Card Bill',
    customerQuote:
      '"Salary khatam ho gayi! Card bill pe Minimum Due sirf ₹2,000 likha hai—har mahine wahi bhar doon toh tension khatam na?"',
    shortsHookLine: 'Credit Card ka sirf "Minimum Due" bharne ki keemat — ₹40,000 ban gaye ₹1,31,449!',
    customerPriorityBadge: 'Sirf Minimum Due bharega',
    bossStickyNote:
      'Banks ka sabse pyaara customer! 5% Minimum Due se late fee bachti hai, par bache bill par 42% APR (3.5%/mo) + byaaj par 18% GST lagta rehta hai!',
    conceptTag: 'Credit Card Minimum Due Trap',
    realWorldLesson:
      'Minimum Due sirf late fee se bachata hai—bache bill par 42% saalana byaaj + 18% GST lagta hai, jisse ₹40,000 clear hone mein ~10.6 saal aur ₹1,31,449 lag jate hain!',
    borrowerDefenseTip:
      'Hamesha "Total Amount Due" bharo. Agar poora bill nahi bhar sakte toh Minimum Due ki jagah sasti EMI mein convert karwao.',
    rbiOrTrustBadge: 'RBI Rule: Byaaj par 18% GST bhi har statement mein judta hai',
    shortsScript: {
      hook0to3s: 'Agar aap Credit Card ka sirf "Minimum Due" bharte ho—toh ₹40,000 ka bill ₹1,31,449 ban jata hai! Dekho kaise...',
      dilemma3to14s:
        'Amit ka bill hai ₹40,000. Offer A: Sirf 5% Minimum Due (starts ₹2,000/mo @ 42% + GST). Offer B: 12-Month Card EMI (16%). Offer C: 24-Month Personal Loan (20%). Sabse badi vasooli kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Pehle mahine ₹2,000 Minimum Due mein ₹1,400 sirf byaaj tha (+ ₹252 GST alag)—asli karz ghata sirf ₹600! Poora bill khatam hone mein 127 mahine (~10.6 saal) lage: ₹77,499 byaaj + ₹13,950 GST = total ₹1,31,449!',
      bachavMantra36to48s:
        'Bachav Mantra: Minimum Due ek trap hai. Hamesha Total Due bharo—warna 42% byaaj + 18% GST aur zero interest-free days!',
      commentBait: 'Kya aapko pata tha Minimum Due pe 42% interest aur uspe 18% GST bhi lagta hai? Comment karo!',
    },
    options: [
      {
        title: 'Sirf 5% Minimum Due',
        badge: '42% APR + 18% GST',
        tagline: 'Shuruat ₹2,000/mo (+GST) — ~10.6 saal ka jaal!',
        displayPaymentLabel: 'initial min due (+GST)',
        finePrint: [
          '42% yearly APR (3.5%/mo) + 18% GST on interest',
          'Month 1: ₹1,400 interest + ₹252 GST, principal drops only ₹600!',
          'Takes 127 months (~10.6 yrs) to clear ₹40,000',
        ],
        shortsBullets: ['42% APR + 18% GST', '~10.6 saal tak karz chalega'],
        customerReaction: '"Sirf ₹2,000 ke aaspaas?! Chalo is weekend phir party karte hain!"',
        bossReaction: '"Badhiya shikaar! ~10.6 saal mein ₹40,000 par ₹77,499 byaaj + ₹13,950 GST = ₹91,449 extra de jayega!"',
        outcomeExplanation: '5% Minimum Due par poora bill clear hone mein 127 mahine (~10.6 saal) lage—₹77,499 byaaj + ₹13,950 GST milakar ₹1,31,449 chukane pade (3.29x)!',
      },
      {
        title: '12-Month Card EMI',
        badge: '16% APR • Fixed',
        tagline: '1 saal mein poora karz zero',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['16% yearly Reducing rate', 'Debt hits ₹0 in 12 months', 'Fixed monthly EMI'],
        shortsBullets: ['16% yearly rate', '12 mahine mein karz zero'],
        customerReaction: '"₹3,629/month thoda tight hai, par 1 saal mein aazaadi!"',
        bossReaction: '"₹3,551 kamake chhod diya? Minimum Due pe 25 guna se zyada vasooli hoti!"',
        outcomeExplanation: 'Fixed 16% EMI par sirf ₹3,551 byaaj laga—Minimum Due (₹91,449 extra) ke mukable ₹87,898 ki bachat!',
      },
      {
        title: '24-Month Personal Loan',
        badge: '20% APR • 2 Yrs',
        tagline: 'Chhoti EMI, fixed finish line',
        displayPaymentLabel: '/mo (24 mos)',
        finePrint: ['20% yearly rate', '24 equal EMIs', 'No revolving compounding'],
        shortsBullets: ['20% yearly rate', '24 mahine mein khatam'],
        customerReaction: '"₹2,036/month mere budget mein ekdum fit hai!"',
        bossReaction: '"₹8,860 theek hai, par Minimum Due card 10 guna se zyada vasooli karta!"',
        outcomeExplanation: '₹2,036/month fixed loan mein 2 saal mein karz khatam aur sirf ₹8,860 kharch—Minimum Due ke mukable ₹82,589 bachte hain!',
      },
    ],
  },
  'in-ep5-home-loan-tenure': {
    name: 'Neha & Vikram',
    ageRole: '30 • Young Couple',
    needTitle: '₹40 Lakh First Home',
    customerQuote:
      '"Sapno ka ghar mil gaya! Bas EMI jitni kam ho sake kar do—₹3,800 bhi bachein toh naya sofa le lenge!"',
    shortsHookLine: 'Sirf ₹3,804 sasti EMI ke chakkar mein ₹29.5 Lakh ka nuksaan! Home Loan truth!',
    customerPriorityBadge: 'Sabse chhoti EMI chahiye',
    bossStickyNote:
      '20 saal ki jagah 30 saal ka Home Loan do—EMI sirf ₹3,804 kam hogi, par bank ko ₹29.5 Lakh EXTRA interest milega!',
    conceptTag: 'Home Loan Tenure Trap (20 vs 30 Yrs)',
    realWorldLesson:
      'Home loan 20 se 30 saal kheenchne par EMI sirf ~10% ghat-ti hai, par kul byaaj ₹29.5 Lakh badh jata hai—ghar ki keemat ka ~3x chukana padta hai!',
    borrowerDefenseTip:
      'Tenure chhota rakho ya har saal 1 extra EMI pre-pay karo (~16.6 saal mein loan khatam aur ~₹9.26 Lakh bachat)—floating home loan prepayment 100% free hai!',
    rbiOrTrustBadge: 'RBI Rule: Floating Home Loan par ₹0 Prepayment Charge!',
    shortsScript: {
      hook0to3s: 'Har mahine sirf ₹3,804 bachane ke chakkar mein is couple ne ₹29.5 Lakh extra de diye—kaise?',
      dilemma3to14s:
        'Neha aur Vikram ko chahiye ₹40 Lakh Home Loan @ 9%. Offer A: 15 saal. Offer B: 20 saal. Offer C: 30 saal. Bank ki sabse moti kamai kisme hogi? 3... 2... 1...',
      twistReveal20to36s:
        '20 saal ki EMI ₹35,989 aur 30 saal ki ₹32,185—farq sirf ₹3,804/month! Par 30 saal mein total byaaj ho gaya ₹75.87 Lakh—yaani ₹40 Lakh ke ghar ke liye ₹1.16 Crore de diye!',
      bachavMantra36to48s:
        'Bachav Mantra: Sasti EMI dekhkar 30 saal ka loan mat lo. RBI rule se floating home loan prepayment free hai—har saal 1 extra EMI bharo!',
      commentBait: 'Aap 20 saal chunte ya 30 saal? Comment mein batao!',
    },
    options: [
      {
        title: '15-Year Smart Home Loan',
        badge: '15 Yrs • 9% APR',
        tagline: 'Higher EMI, massive lakhs saved',
        displayPaymentLabel: '/mo (15 yrs)',
        finePrint: ['9% floating rate', 'Home debt-free in 15 yrs', 'Lowest total interest'],
        shortsBullets: ['9% rate • 15 years', 'Lowest total interest'],
        customerReaction: '"₹40,571/month heavy hai, par 15 saal mein poora ghar hamara!"',
        bossReaction: '"₹33.03 Lakh interest? 30 saal dete toh ₹75.87 Lakh kamate!"',
        outcomeExplanation: '15 saal mein ₹33.03 Lakh interest banta hai—30 saal (₹75.87L) ke mukable ₹42.84 Lakh ki seedhi bachat!',
      },
      {
        title: '20-Year Standard Home Loan',
        badge: '20 Yrs • 9% APR',
        tagline: 'Balanced EMI and tenure',
        displayPaymentLabel: '/mo (20 yrs)',
        finePrint: ['9% floating rate', '240 monthly EMIs', 'Free prepayment anytime'],
        shortsBullets: ['9% rate • 20 years', 'Balanced EMI'],
        customerReaction: '"₹35,989/month theek hai, sambhal lenge."',
        bossReaction: '"₹46.37 Lakh theek hai, par 30 saal mein ₹29.5 Lakh aur milte!"',
        outcomeExplanation: '20 saal mein ₹46.37 Lakh byaaj hai—par 30 saal karne par yahi ₹75.87 Lakh pahunch jata hai!',
      },
      {
        title: '30-Year Ultra-Low EMI',
        badge: '30 Yrs • Stretched',
        tagline: 'Sirf ₹3,804 kam EMI — 10 saal extra tenure!',
        displayPaymentLabel: '/mo (30 yrs!)',
        finePrint: [
          '9% interest across 360 months',
          'First 10 years mostly pay interest only',
          'Lowest monthly EMI (₹32,185)',
        ],
        shortsBullets: ['EMI sirf ₹3,804 kam', '360 months (30 yrs) tenure'],
        customerReaction: '"Are wah! ₹32,185/month! Ab toh sofa aur AC dono aa jayenge!"',
        bossReaction: '"JACKPOT!! ₹40 Lakh ke ghar pe ₹1.16 Crore vasool liye—₹75.87 Lakh pure interest!"',
        outcomeExplanation: '₹3,804/month bachane ke liye 10 saal extra kheenche—natija ₹29.5 Lakh extra byaaj!',
      },
    ],
  },
  'in-ep6-meter-byaaj': {
    name: 'Ramlal Chacha',
    ageRole: '48 • Kirana Shop Owner',
    needTitle: 'Diwali Shop Inventory',
    customerQuote:
      '"Diwali ka maal bharna hai beta! Bank 18% bol raha hai—pados ke sahukar ji sirf 5% le rahe hain, wahi sasta hai na?"',
    shortsHookLine: '"5% Byaaj" vs "18% Bank Loan" — Chacha ne 5% chuna aur 6 GUNA zyada diya! Kyun?',
    customerPriorityBadge: 'Monthly vs Yearly confusion',
    bossStickyNote:
      'Bhasha ka khel! Bank "saalana" (18%/yr) bolta hai, par local soodkhor "mahina" (5%/mo) bolta hai. 5% × 12 = 60% per year!!',
    conceptTag: 'Meter Byaaj (5%/mo = 60%/yr)',
    realWorldLesson:
      'Local lenders "3% ya 5% saikda" (monthly) bolte hain. Mahine ki rate ko 12 se guna karo—5% monthly = 60% yearly!',
    borrowerDefenseTip:
      'Jab koi 2%, 3% ya 5% byaaj bole, turant pucho: "Mahine ka ya saal ka?" Monthly rate ko hamesha ×12 karke bank se compare karo.',
    rbiOrTrustBadge: 'Mudra Loan / Bank OD 10–18% saalana par milte hain',
    shortsScript: {
      hook0to3s: 'Chacha ji ne 18% bank loan chhod diya kyunki sahukar sirf "5% byaaj" le raha tha—aur yahi sabse badi galti thi!',
      dilemma3to14s:
        'Chacha ji ko dukaan ke liye ₹50,000 chahiye 1 saal ke liye. Offer A: 18%/yr Bank Loan. Offer B: "Sirf 5%/month" Meter Byaaj. Offer C: 24%/yr NBFC. Sabse zyada kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        '5% sunne mein 18% se chhota laga—par woh 5% HAR MAHINE ka hai! 5 × 12 = 60% saalana! Jahan 18% bank loan pe sirf ₹5,008 byaaj banta, wahan 5% meter byaaj pe poore ₹30,000 byaaj lag gaya—6 guna zyada!',
      bachavMantra36to48s:
        'Bachav Mantra: Jab bhi koi 3% ya 5% byaaj bole, turant ×12 karo! Monthly aur yearly ka farq samjho aur family ko bhi batao.',
      commentBait: 'Kya aapke ilake mein bhi aise hi "saikde" par byaaj chalta hai? Comment karo!',
    },
    options: [
      {
        title: 'Bank Business Loan (18%/yr)',
        badge: '18% Yearly • Safe',
        tagline: 'Saalana rate, sabse kam kul byaaj',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['18% yearly Reducing rate', 'Total interest only ~₹5,008', '100% legal & safe'],
        shortsBullets: ['18% yearly rate', 'Total interest ~₹5,008'],
        customerReaction: '"Are beta, 18% sunke darr gaya tha—asli byaaj toh sirf ₹5,008 nikla!"',
        bossReaction: '"₹5,008?! Tumne Chacha ko asli math kyun samjha diya?!"',
        outcomeExplanation: '18% saalana Reducing loan par 1 saal mein sirf ₹5,008 byaaj banta hai.',
      },
      {
        title: '"Sirf 5%" Meter Byaaj',
        badge: '5% Monthly (= 60%/yr!)',
        tagline: '5% sunne mein chhota — asal mein 60% saalana!',
        displayPaymentLabel: 'sirf byaaj/mo (principal baki!)',
        finePrint: [
          '₹2,500 every month interest only (5% × 12 = 60%/yr!)',
          '₹30,000 interest in 1 year + ₹50,000 principal still due!',
          'Miss 1 month = interest compounds on interest',
        ],
        shortsBullets: ['5% monthly = 60% yearly!', '₹30,000 sirf byaaj!'],
        customerReaction: '"Haan beta, 5% toh 18% se bahut kam hai! ...Are yeh har mahine ₹2,500?!"',
        bossReaction: '"Gazab chaal! 5% mahina = 60% saalana! ₹50,000 pe ₹30,000 seedha munafa!"',
        outcomeExplanation: '5% monthly = 60% yearly—Chacha ne 1 saal mein ₹30,000 sirf byaaj diya (bank se 6 guna zyada)!',
      },
      {
        title: 'NBFC Shop Loan (24%/yr)',
        badge: '24% Yearly • 12 Mos',
        tagline: 'Fast approval, saalana rate',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['24% yearly Reducing rate', '12 monthly EMIs', 'Total interest ~₹6,736'],
        shortsBullets: ['24% yearly rate', 'Total interest ~₹6,736'],
        customerReaction: '"24% thoda zyada hai, chalo kaam chal jayega."',
        bossReaction: '"₹6,736 mein hi maan gaye? 5% meter byaaj ₹30,000 de raha tha!"',
        outcomeExplanation: '24% saalana bhi 5% monthly (60% saalana) se 4 guna se zyada sasta hai!',
      },
    ],
  },
  'in-ep7-hidden-fees-foreclosure': {
    name: 'Deepak Mehra',
    ageRole: '28 • IT Employee',
    needTitle: '₹2 Lakh Personal Loan (6-Mo Close)',
    customerQuote:
      '"6 mahine mein bonus aayega toh poora loan band kar doonga! Bas sabse kam interest rate wala loan de do!"',
    shortsHookLine: 'Sabse "kam interest" wale loan mein lage ₹40,151 EXTRA! Bank ka chhupa khel!',
    customerPriorityBadge: '6 mahine mein loan close karega',
    bossStickyNote:
      'Jaldi band karega toh high APR kaam nahi aayega! "12% low rate" dikhao aur 5% processing fee + ₹12,000 mandatory insurance + 4% foreclosure charge chipkao!',
    conceptTag: 'Processing Fee, Insurance & Foreclosure',
    realWorldLesson:
      'Low headline rate aksar 5% processing fee, bundled insurance, aur 4% foreclosure penalty chhupa leta hai—jo early closure par bahut mehenga padta hai.',
    borrowerDefenseTip:
      'Sign se pehle RBI ka KFS (Key Fact Statement) maango aur optional/bundled loan insurance lene se saaf mana karo.',
    rbiOrTrustBadge: 'RBI KFS mein har hidden fee likhna mandatory hai',
    shortsScript: {
      hook0to3s: 'Deepak ne 12% wala sasta loan chuna aur 16% wale se ₹25,600 zyada gawa diye—kaise?',
      dilemma3to14s:
        'Deepak ko ₹2 Lakh chahiye aur 6 mahine mein bonus se loan close karega. Offer A: 12% + Processing Fee + Insurance + Foreclosure. Offer B: 16% Zero-Fee. Offer C: 20% Zero-Fee. Sabse zyada kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        '6 mahine mein 16% loan ka byaaj sirf ₹14,549 bana. Par 12% wale mein ₹11,294 byaaj + ₹10,000 fee + ₹12,000 insurance + ₹6,857 foreclosure penalty lagi—total ₹40,151 vasool liye!',
      bachavMantra36to48s:
        'Bachav Mantra: Sirf interest % mat dekho—sign se pehle RBI ka KFS maango aur jabran loan insurance se saaf mana karo!',
      commentBait: 'Kya kabhi bank ne aapko loan ke saath "mandatory insurance" chipkaya hai? Comment karo!',
    },
    options: [
      {
        title: '"Lowest 12%" VIP Loan',
        badge: '12% • Fee Bundle',
        tagline: 'Lowest rate! + 5% fee + ₹12k insurance + 4% foreclosure',
        displayPaymentLabel: '/mo + hidden charges',
        finePrint: [
          '12% headline rate (looks cheapest!)',
          '5% processing fee (₹10,000) + ₹12,000 mandatory insurance',
          '4% foreclosure penalty on closing in 6 months!',
        ],
        shortsBullets: ['5% fee + ₹12,000 insurance', '4% early closure penalty'],
        customerReaction: '"12% sabse kam hai—sign kar diya! Are ₹22,000 fee aur insurance alag se jod diye?!"',
        bossReaction: '"Masterstroke! 6 mahine mein hi interest + fee + insurance + penalty se poore ₹40,151 pakke!"',
        outcomeExplanation: '12% sabse sasta dikha, par ₹10k fee + ₹12k insurance + ₹6,857 foreclosure ne ise lagbhag 3 guna mehenga (₹40,151) bana diya!',
      },
      {
        title: '16% Zero-Fee Loan',
        badge: '16% • ₹0 Fee/Penalty',
        tagline: 'Kabhi bhi free mein close karo',
        displayPaymentLabel: '/mo (closes in 6 mo)',
        finePrint: ['16% yearly rate', '₹0 processing fee & no insurance', '₹0 foreclosure penalty'],
        shortsBullets: ['16% rate • ₹0 fee', 'Early close 100% free'],
        customerReaction: '"Badhiya! 6 mahine mein bonus se band kiya aur zero penalty lagi!"',
        bossReaction: '"Sirf ₹14,549?! Jab customer jaldi close karne wala tha, fee bundle dena tha!"',
        outcomeExplanation: 'Zero fee aur zero foreclosure par 16% loan 6 mahine mein ₹14,549 mein nipat gaya.',
      },
      {
        title: '20% Zero-Fee Loan',
        badge: '20% • ₹0 Fee',
        tagline: 'Higher rate, par early closure par zero penalty',
        displayPaymentLabel: '/mo (closes in 6 mo)',
        finePrint: ['20% yearly rate', '₹0 processing fee', '₹0 foreclosure charge'],
        shortsBullets: ['20% rate • ₹0 fee', '₹0 foreclosure charge'],
        customerReaction: '"20% zyada tha, par shukr hai jaldi band karne pe fine nahi laga."',
        bossReaction: '"₹18,250 theek hai—par 12% fee bundle mein poore ₹40,151 ki kamai thi!"',
        outcomeExplanation: '20% Zero-Fee loan bhi 6 mahine mein close karne par "12% + fees" se aadhe se kam mein pada!',
      },
    ],
  },
  'in-ep8-bnpl-cibil': {
    name: 'Bunty Kumar',
    ageRole: '21 • College Student',
    needTitle: '₹6,000 Online Shopping',
    customerQuote:
      '"Yaar sale aaj khatam ho rahi hai! App pe Buy Now Pay Later dikh raha hai—yeh toh bilkul free hai na?"',
    shortsHookLine: '₹6,000 ki "Buy Now Pay Later" shopping — 1 miss pe ₹2,340 fine + CIBIL barbaad!',
    customerPriorityBadge: 'Sale ke chakkar mein abhi chahiye',
    bossStickyNote:
      'BNPL free wallet nahi, asli PAN-linked loan hai! 1 due date miss hote hi ₹1,800 late/bounce fee + 36% APR + CIBIL -80 points!',
    conceptTag: 'BNPL Late Fee & CIBIL Bomb',
    realWorldLesson:
      'BNPL ek real personal loan hai jo aapke CIBIL report mein dikhta hai. Ek late payment bhari penalty aur saalon ke liye CIBIL kharab kar sakta hai.',
    borrowerDefenseTip:
      'BNPL tabhi use karo jab account mein paisa pehle se ho aur Auto-Pay on ho—warna ₹500 ki galti future loan rok sakti hai.',
    rbiOrTrustBadge: 'Har BNPL account aapke CIBIL mein Loan dikhta hai',
    shortsScript: {
      hook0to3s: '₹6,000 ke joote "Buy Now Pay Later" pe liye—aur 3 mahine baad iska CIBIL score 80 points gir gaya!',
      dilemma3to14s:
        'Bunty ko sale mein ₹6,000 shopping karni hai. Offer A: 3-Month EMI. Offer B: 6-Month Mini Loan. Offer C: "Free BNPL" (Late Fee + 36%). Sabse badi kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Bunty due date bhool gaya! Turant ₹1,800 late + bounce charge aur 36% penalty byaaj (₹540) lag gaya—₹6,000 ke jooton pe ₹2,340 extra aur CIBIL record kharab!',
      bachavMantra36to48s:
        'Bachav Mantra: BNPL free nahi, asli loan hai! Ek chhoti si chook aapka CIBIL score saalon ke liye bigaad sakti hai.',
      commentBait: 'Kya aapne kabhi check kiya aapke CIBIL mein kitne BNPL loans chal rahe hain?',
    },
    options: [
      {
        title: '3-Month Fixed EMI',
        badge: '15% APR • Clean',
        tagline: 'Chhota sa byaaj, poora control',
        displayPaymentLabel: '/mo (3 mos)',
        finePrint: ['15% yearly rate', 'Total interest only ₹151', 'CIBIL safe'],
        shortsBullets: ['Total interest ₹151', 'CIBIL safe'],
        customerReaction: '"₹2,050 teen mahine bhar doonga, tension free!"',
        bossReaction: '"₹151?! Chai-samose ke paise bhi nahi nikle!"',
        outcomeExplanation: '3 mahine ki saaf EMI par sirf ₹151 interest bana.',
      },
      {
        title: '6-Month Mini Loan',
        badge: '24% APR • 6 Mos',
        tagline: 'Fixed EMIs, no bounce trap',
        displayPaymentLabel: '/mo (6 mos)',
        finePrint: ['24% yearly rate', '6 small EMIs', 'No surprise late-fee bomb'],
        shortsBullets: ['24% yearly rate', '6 small EMIs'],
        customerReaction: '"₹1,071/month pocket money se nikal jayega."',
        bossReaction: '"₹427 theek hai, par BNPL late + bounce fee mein ₹2,340 the!"',
        outcomeExplanation: '24% ka 6-month loan bhi sirf ₹427 leta hai—BNPL miss se 5 guna kam!',
      },
      {
        title: '"Free" BNPL Pay-Later*',
        badge: 'Late Fee + CIBIL Bomb',
        tagline: 'Abhi ₹0! *1 din chooke toh heavy fine + CIBIL hit',
        displayPaymentLabel: 'pay-later (miss = bomb!)',
        finePrint: [
          '₹1,800 late + auto-debit bounce fee on missing date',
          '36% yearly penalty interest on overdue bill',
          'Direct CIBIL default report (-80 points!)',
        ],
        shortsBullets: ['Miss pe ₹1,800 fee + 36%', 'CIBIL score -80 points!'],
        customerReaction: '"1 click mein joote mil gaye... Oh! ₹1,800 late fee aur CIBIL gir gaya?!"',
        bossReaction: '"Ha-ha! ₹6,000 ke jooton pe ₹2,340 kamai! Yahi hai BNPL ka asli business!"',
        outcomeExplanation: '1 due date miss karne se ₹1,800 fine + ₹540 penalty interest laga aur CIBIL bhi damage ho gaya!',
      },
    ],
  },
  'in-ep9-gold-loan-bullet': {
    name: 'Kavita Joshi',
    ageRole: '38 • Boutique Owner',
    needTitle: '₹1.5 Lakh Gold Loan',
    customerQuote:
      '"Wedding season ke liye machines lagani hain. Gold rakh kar ₹1.5 Lakh chahiye—mahine ka kharch sabse kam rakho!"',
    shortsHookLine: 'Gold Loan ki "sasti EMI" ka sach — 1 saal bharne ke baad bhi karz ₹1 nahi ghata!',
    customerPriorityBadge: 'Lowest monthly outgo chahiye',
    bossStickyNote:
      'Bullet Gold Loan do! Har mahine sirf ₹2,250 byaaj bharengi—12 mahine baad bhi poora ₹1.5 Lakh ek saath due hoga + ₹6,000 renewal fee!',
    conceptTag: 'Bullet Gold Loan Trap',
    realWorldLesson:
      'Bullet Gold Loan mein har mahine sirf interest jaata hai, principal ₹1 nahi ghat-ta. Saal ke end mein poora lump sum na dene par auction ka khatra rehta hai.',
    borrowerDefenseTip:
      'Gold loan mein EMI plan chuno ya har mahine thoda-thoda principal (part-payment) zaroor jama karte raho.',
    rbiOrTrustBadge: 'Bank Gold Loans (9–11%) NBFC se kaafi saste hote hain',
    shortsScript: {
      hook0to3s: 'Kavita ji ne 1 saal tak har mahine gold loan bhara—phir bhi unka karz ₹1 bhi kam nahi hua! Kaise?',
      dilemma3to14s:
        'Kavita ji ko ₹1.5 Lakh Gold Loan chahiye. Offer A: Bank 11% EMI Gold Loan. Offer B: "Sirf ₹2,250/mo" Bullet Gold Loan (18% IO). Offer C: 15% EMI Gold Loan. Sabse badi kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Bullet loan mein ₹2,250 sirf byaaj tha—₹1 principal nahi ghata! Saal ke end mein ₹27,000 byaaj ke baad bhi ₹1.5 Lakh poora khada tha + ₹6,000 renewal fee = ₹33,000 kamai!',
      bachavMantra36to48s:
        'Bachav Mantra: Bullet Gold Loan mein principal nahi ghat-ta. Hamesha EMI bank gold loan chuno ya har mahine part-payment karo.',
      commentBait: 'Kya aapki family mein kisi ne Bullet Gold Loan liya hai? Unhe yeh video zaroor bhejo!',
    },
    options: [
      {
        title: 'Bank 11% EMI Gold Loan',
        badge: '11% • Safe EMI',
        tagline: 'Har mahine principal ghat-ta hai, gold safe',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['11% yearly bank rate', 'Debt hits ₹0 in 12 months', 'Gold 100% safe'],
        shortsBullets: ['11% bank rate', '12 mahine mein karz ₹0'],
        customerReaction: '"₹13,257/month hai, par saal khatam hote hi gold wapas haath mein!"',
        bossReaction: '"Sirf ₹9,087 interest?! Bullet loan mein toh ₹33,000 ki kamai thi!"',
        outcomeExplanation: 'Bank ka EMI gold loan sirf ₹9,087 byaaj mein gold poori tarah free kar deta hai.',
      },
      {
        title: 'Bullet Gold Loan (Interest-Only)',
        badge: '18% IO • 12-Mo Cliff',
        tagline: 'Sirf ₹2,250/mo! (Principal ₹0 ghatega!)',
        displayPaymentLabel: '/mo (interest ONLY!)',
        finePrint: [
          '18% interest-only (principal shrinks ₹0!)',
          'Full ₹1,50,000 lump sum due at Month 12',
          '₹6,000 renewal/auction penalty if unpaid',
        ],
        shortsBullets: ['Principal ₹0 ghatega!', 'Year end pe ₹1.5L ek saath + ₹6k fee'],
        customerReaction: '"Sirf ₹2,250/month?! ...Par saal ke end mein poora ₹1.5 Lakh kahan se laoongi?!"',
        bossReaction: '"Gazab! ₹27,000 byaaj + ₹6,000 renewal fee = ₹33,000 kamai aur gold abhi bhi hamare paas!"',
        outcomeExplanation: '12 mahine ₹2,250 bharne ke baad bhi ₹1.5 Lakh principal khada raha—total ₹33,000 extra aur auction ka darr!',
      },
      {
        title: 'NBFC 15% EMI Gold Loan',
        badge: '15% • EMI Plan',
        tagline: 'Thoda zyada rate, par karz khatam hota hai',
        displayPaymentLabel: '/mo (12 mos)',
        finePrint: ['15% yearly Reducing rate', 'Principal drops every EMI', 'Debt hits ₹0 at Month 12'],
        shortsBullets: ['15% yearly EMI', 'Year end pe karz ₹0'],
        customerReaction: '"₹13,539/month thoda zyada hai, par gold wapas mil jayega."',
        bossReaction: '"₹12,465 theek hai, par Bullet Gold Loan lagbhag 3x kamai karta!"',
        outcomeExplanation: 'EMI plan mein principal har mahine ghat-ta hai, isliye 15% EMI bhi 18% Bullet se ₹20,000+ sasta padta hai.',
      },
    ],
  },
  'in-ep10-final-combo': {
    name: 'Vikas Dubey',
    ageRole: '35 • Private Job',
    needTitle: 'Behen Ki Shaadi — ₹3 Lakh',
    customerQuote:
      '"Shaadi agle hafte hai! Papers padhne ka time nahi—bas EMI ₹8,500 ke aaspaas rakho aur jahan kahoge sign kar doonga!"',
    shortsHookLine: 'Final Test: ₹3 Lakh Shaadi Loan — same EMI, par ₹1.21 Lakh ka farq!',
    customerPriorityBadge: 'Final Round • Fine print nahi padhega',
    bossStickyNote:
      'Final Boss! Sab traps ek saath lagao: 5 saal tenure + 20% APR + 6% processing fee + ₹15,000 mandatory insurance + ₹450/mo junk add-on!',
    conceptTag: 'Final Test: Stacked Fees Trap',
    realWorldLesson:
      'Jaldbaazi mein bina padhe sign karne par long tenure + high APR + processing fee + insurance + monthly add-on milkar ₹3 Lakh ko ₹5.37 Lakh bana dete hain!',
    borrowerDefenseTip:
      'Chahe kitni bhi jaldi ho, sign se pehle 2 minute ruk kar RBI KFS mein (1) APR, (2) Fees/Insurance, aur (3) Total Payable zaroor dekho.',
    rbiOrTrustBadge: 'Sign se pehle hamesha Total Amount Payable check karo!',
    shortsScript: {
      hook0to3s: 'Dono loan ki EMI lagbhag same hai—₹8,400–₹8,657! Phir bhi ek loan ₹1.21 Lakh zyada mehenga hai! Pehchano kaun-sa?',
      dilemma3to14s:
        'Vikas ko shaadi ke liye ₹3 Lakh chahiye aur woh papers nahi padhega. Offer A: 4-Yr Bank Loan (₹7,900/mo). Offer B: 4-Yr Personal Loan (₹8,657/mo). Offer C: 5-Yr "Platinum Shaadi Pack" (₹8,398/mo). Sabse zyada kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Offer C ki EMI toh B se bhi kam dikhi—par usmein 5 saal tenure, 20% byaaj, ₹18,000 fee, ₹15,000 insurance aur ₹450/mo add-on juda tha! ₹3 Lakh pe ₹2.37 Lakh extra vasool liye!',
      bachavMantra36to48s:
        'Bachav Mantra: Jaldbaazi mein kabhi sirf EMI dekhkar sign mat karo. 2 minute mein KFS ka "Total Payable" check karo—lakhon bachenge!',
      commentBait: 'Aapne 10 mein se kitne traps sahi pehchane? Comment mein apna score likho!',
    },
    options: [
      {
        title: '4-Year Clean Bank Loan',
        badge: '12% • ₹0 Hidden Fee',
        tagline: 'Kam EMI aur sabse kam kul kharch',
        displayPaymentLabel: '/mo (4 yrs)',
        finePrint: ['12% yearly rate', '₹0 processing fee', 'No mandatory insurance or add-on'],
        shortsBullets: ['12% yearly rate', '₹0 fee • no insurance'],
        customerReaction: '"₹7,900/month aur zero faltu charge? Bahut-bahut thank you bhaiya!"',
        bossReaction: '"₹79,207 mein maan gaye?! Platinum Pack mein ₹2.37 Lakh ki kamai thi!"',
        outcomeExplanation: 'Clean 12% bank loan mein EMI bhi sabse kam hai (₹7,900) aur kul kharch bhi ₹1.58 Lakh (₹1,57,683) kam!',
      },
      {
        title: '4-Year Personal Loan',
        badge: '17% • No Add-Ons',
        tagline: 'Zyada rate, par zero extra add-on fees',
        displayPaymentLabel: '/mo (4 yrs)',
        finePrint: ['17% yearly rate', '48 EMIs', '₹0 fee & no junk add-ons'],
        shortsBullets: ['17% yearly rate', '₹0 fee • 4 years'],
        customerReaction: '"₹8,657/month hai, chalo shaadi ka kaam ho jayega."',
        bossReaction: '"₹1.16 Lakh (₹1,15,513) theek hai—par 5-Yr Platinum Pack double se zyada kamata!"',
        outcomeExplanation: 'Offer C ki EMI (₹8,398) Offer B (₹8,657) se kam dikhti hai, phir bhi Offer C mein ₹1.21 Lakh zyada vasool hota hai!',
      },
      {
        title: 'Platinum Shaadi Pack (5 Yrs)',
        badge: '20% + Fee + Insurance',
        tagline: 'Sasti EMI! Par andar 4 traps ek saath jude hain!',
        displayPaymentLabel: '/mo (incl. add-on)',
        finePrint: [
          '20% interest stretched across 60 months (5 yrs)',
          '6% processing fee (₹18,000) + ₹15,000 mandatory insurance',
          '₹450/month "Credit Shield" add-on (₹27,000 extra!)',
        ],
        shortsBullets: ['60 mo @ 20% + 6% fee', '₹15k insurance + ₹450/mo'],
        customerReaction: '"₹8,398/month toh Offer B se bhi kam hai! Lao fatafat sign kar deta hoon!"',
        bossReaction: '"SUPERSTAR!! ₹3 Lakh ke loan par ₹2,36,890 ka pure profit—kam EMI ka sabse bada bharam!"',
        outcomeExplanation: '5 yrs + 20% interest (₹1.77L) + ₹18k fee + ₹15k insurance + ₹27k add-on = ₹2,36,890 extra—even though EMI looked cheaper than Offer B!',
      },
    ],
  },
}

export const indiaJhatpatHinglishPack: GamePack = {
  ...indiaJhatpatHindiPack,
  id: 'india-jhatpat-hinglish',
  languageLabel: 'Hinglish',
  name: 'Kachcha Chittha × Jhatpat Finance (Hinglish)',
  brandName: 'Kachcha Chittha',
  subtitle: '10 Real Indian Loan Traps — Khel-Khel Mein Seekhein Asli Hisaab',
  shopName: 'Jhatpat Finance',
  bossName: 'Boss Tiwari',
  introTagline:
    'Jhatpat Finance ke counter par baithein, 10 asli Indian customers ko sabse zyada munafe wale loan mein manzoori dein, aur har deal ke baad dekhein asli Kachcha Chittha.',
  ui: HINGLISH_UI_LABELS,
  interludes: HINGLISH_INTERLUDES,
  scenarios: indiaJhatpatHindiPack.scenarios.map((s) => {
    const ov = hinglishOverrides[s.id]
    if (!ov) return s
    return {
      ...s,
      name: ov.name,
      ageRole: ov.ageRole,
      needTitle: ov.needTitle,
      customerQuote: ov.customerQuote,
      shortsHookLine: ov.shortsHookLine,
      customerPriorityBadge: ov.customerPriorityBadge,
      bossStickyNote: ov.bossStickyNote,
      conceptTag: ov.conceptTag,
      realWorldLesson: ov.realWorldLesson,
      borrowerDefenseTip: ov.borrowerDefenseTip,
      rbiOrTrustBadge: ov.rbiOrTrustBadge,
      shortsScript: ov.shortsScript,
      options: [
        { ...s.options[0], ...ov.options[0] },
        { ...s.options[1], ...ov.options[1] },
        { ...s.options[2], ...ov.options[2] },
      ],
    }
  }),
}
