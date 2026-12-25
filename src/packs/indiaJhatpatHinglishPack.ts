import type { BossInterlude, GamePack, PackUiLabels, ShortsScriptGuide } from '../types/game'
import { indiaJhatpatHindiPack } from './indiaJhatpatPack'

const HINGLISH_UI_LABELS: PackUiLabels = {
  eyebrowBadge: 'Kachcha Chittha',
  shopSubBanner: '2 minute mein manzoori, 2 saal ki majboori',
  clockInBtn: 'Duty shuru karo (10 cases)',
  shortsStudioBtn: '9:16 Studio',
  shiftProfitLabel: 'Total kamai',
  reputationLabel: 'Customers ka bharosa',
  customerWord: 'Customer',
  bossTipBtn: 'Boss ki tip',
  calcBtn: 'Calculator',
  wantsLabel: 'Zaroorat',
  chooseOfferHeading: 'Customer ko kaun-sa loan doge',
  compareOffersHeading: 'Teeno offers ka seedha farq',
  goalHint: 'Aapka kaam: Woh offer chuno jismein dukaan ki sabse zyada kamai ho',
  stampOfferPrefix: 'Pass karo — Offer',
  approvedStampText: 'Approved',
  finePrintHeader: 'Loan ki shartein',
  totalPaidLabel: 'Customer ne total bhara',
  yourProfitLabel: 'Dukaan ki extra kamai',
  maxProfitPill: 'Sabse zyada kamai',
  maxProfitHeadline: 'Sahi pakda — sabse zyada kamai wala loan',
  missedProfitHeadline: 'Zyada kamai wala loan chhoot gaya',
  nextCustomerBtn: 'Agla customer',
  clockOutBtn: 'Duty khatam — pura hisaab dekho',
  realLessonPrefix: 'Asli baat',
  receiptTitleSuffix: 'ka pura hisaab',
  customerPaysTotalLabel: 'Total chukaya',
  reportTopbarTitle: 'Pura hisaab report',
  reportBrandStamp: 'Kachcha Chittha',
  playAgainBtn: 'Phir se khelo',
  printBtn: 'Print / PDF',
  survivalHeading: 'Loan ke jaal se bachne ke 10 aasaan tarike',
  survivalIntro:
    'Abhi aapne counter ke us paar baith kar dekha ki loan dene wale kaise kamate hain. Real life mein apna paisa bachane ke liye yeh 10 baatein hamesha yaad rakho:',
  ledgerHeading: 'Har customer ka pura hisaab-kitaab',
  rule1Title: 'Customer ki baat suno',
  rule1Body: 'Har customer kya maang raha hai — kam EMI, turant cash ya 0% offer — dhyan se dekho',
  rule2Title: 'Sabse zyada kamai wala loan chuno',
  rule2Body: 'A, B ya C mein se woh offer pass karo jismein Jhatpat Finance ko sabse zyada paisa mile',
  rule3Title: 'Asli hisaab samjho',
  rule3Body: 'Har case ke baad bill mein dekho ki customer ki jeb se kahan-kahan extra paisa nikla',
}

const HINGLISH_INTERLUDES: BossInterlude[] = [
  {
    afterRound: 3,
    senderName: 'Boss Tiwari',
    senderTitle: 'Branch Head, Jhatpat Finance',
    subject: 'Shabaash, ab bade loans ka khel shuru karte hain',
    body: 'No-Cost EMI, Flat byaaj aur 7-day loan apps toh bas shuruat thi. Agle 3 customers mein asli kamai hogi — Credit Card ka Minimum Due, 30 saal ka Home Loan aur 5% mahine wala byaaj. Yaad rakho: customer sirf chhoti EMI dekhta hai, tum total kamai dekho.',
    unlockedFeature: 'Agle cases: Credit Card bill, 30-saal Home Loan aur mahine wala byaaj',
  },
  {
    afterRound: 6,
    senderName: 'Boss Tiwari',
    senderTitle: 'Branch Head, Jhatpat Finance',
    subject: 'Badhiya kaam, ab bade counter ki baari hai',
    body: 'Tum toh hisaab ke pakke nikle. Aakhiri 4 customers mein chhupi hui file fee, zabardasti ka insurance, Pay-Later ki late fee aur Gold Loan ka jaal hai. Dekhte hain tum kitni kamai nikalte ho.',
    unlockedFeature: 'Agle cases: Loan jaldi band karne ka charge, Pay-Later, Gold Loan aur Shaadi Loan',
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
    ageRole: '22 saal • College Student',
    needTitle: 'Naya iPhone kharidna hai',
    customerQuote:
      '"Bhaiya, ₹80,000 wala iPhone lena hai! Agar 0% No-Cost EMI mil jaye toh maza aa jaye — ek rupaya bhi extra nahi lagega na?"',
    shortsHookLine: '₹80,000 ka iPhone "0% No-Cost EMI" pe — kya sach mein ₹0 extra lagta hai?',
    customerPriorityBadge: '0% No-Cost EMI chahiye',
    bossStickyNote:
      'Andar ki baat: "No-Cost EMI" lete hi ₹6,000 ka cash discount khatam ho jata hai, upar se file fee aur har mahine bank ke chhupe byaaj par 18% GST alag se kat-ta hai.',
    conceptTag: 'No-Cost EMI ka sach',
    realWorldLesson:
      '"0% No-Cost EMI" free nahi hoti. Ismein cash payment par milne wala discount haath se nikal jata hai, processing fee lagti hai, aur bank ke chhupe byaaj par 18% GST bhi aapki jeb se jata hai.',
    borrowerDefenseTip:
      'No-Cost EMI lene se pehle shopkeeper se seedha pucho: "Pura payment ek saath karne par kitna discount milega?" Us discount, fee aur GST ko jod kar asli kharch dekho.',
    rbiOrTrustBadge: 'Dhyan rakho: Cash discount + fee + 18% GST jod kar hi asli keemat pata chalti hai',
    shortsScript: {
      hook0to3s: '₹80,000 ke iPhone par "0% No-Cost EMI" — kya sach mein ek rupaya bhi extra nahi lagta?',
      dilemma3to14s:
        'Main hoon Jhatpat Finance ke counter par! Raju aaya hai ₹80,000 MRP wala iPhone lene, jo cash discount mein ₹74,000 ka mil raha hai. Offer A: 6 mahine ka Bank Loan (12%). Offer B: 0% No-Cost EMI. Offer C: 12 mahine ka Direct Loan (14%). Sabse zyada kamai kisme hogi? 3... 2... 1... comment mein batao!',
      twistReveal20to36s:
        'Sunne mein 0% free lagta hai — par yahi asli jaal hai! Cash mein phone ₹74,000 ka tha. No-Cost EMI lete hi ₹6,000 ka discount gaya, ₹2,359 fee-GST laga aur chhupe byaaj par ₹1,105 GST alag — total ₹83,464 gaye, yaani ₹9,464 extra!',
      bachavMantra36to48s:
        'Yaad rakho: Agli baar "No-Cost EMI" dekho toh cash discount + fee + GST zaroor jodo. Warna 0% ke naam par bhari paisa chala jata hai!',
      commentBait: 'Kya aapne bhi kabhi No-Cost EMI par phone ya saaman liya hai? Comment mein batao!',
    },
    options: [
      {
        title: '6 mahine ka seedha Bank Loan',
        badge: '12% byaaj • ₹6,000 cash discount mila',
        tagline: '₹74,000 ki cash price par seedha 12% loan',
        displayPaymentLabel: 'har mahine (6 mahine)',
        finePrint: [
          '₹6,000 ka cash discount mila (loan sirf ₹74,000 ka)',
          'Ghat-te balance par 12% yearly byaaj',
          '₹0 processing fee',
        ],
        shortsBullets: ['₹74,000 pe 12% byaaj', '₹0 processing fee'],
        customerReaction: '"Are badhiya, ₹6,000 ka discount bhi mil gaya aur 6 mahine mein loan bhi khatam!"',
        bossReaction: '"Sirf ₹2,611 ki kamai?! Jab customer khud 0% maang raha tha toh No-Cost EMI kyun nahi diya?!"',
        outcomeExplanation:
          '₹74,000 cash price par 6 mahine ke 12% loan mein sirf ₹2,611 byaaj laga (total ₹76,611) — yeh No-Cost EMI (₹83,464) se seedha ₹6,853 sasta pada.',
      },
      {
        title: '0% No-Cost EMI Offer',
        badge: '0% byaaj likha hai • chhupa kharch',
        tagline: 'Cash discount khatam + file fee + 18% GST alag',
        displayPaymentLabel: 'har mahine ("0%" EMI)',
        finePrint: [
          '₹6,000 ka cash discount nahi milega',
          '₹1,999 processing fee + 18% GST',
          'Bank ke chhupe byaaj par har mahine 18% GST alag katega',
        ],
        shortsBullets: ['₹6,000 cash discount khatam', '₹1,999 fee + 18% GST'],
        customerReaction: '"Wah! ₹6,667 mahina aur 0% byaaj! Turant pack kar do bhaiya!"',
        bossReaction: '"Kamaal kar diya! Customer bhi khush aur ₹74,000 wale phone par ₹9,464 extra nikal aaye!"',
        outcomeExplanation:
          'Cash mein phone ₹74,000 ka tha, par No-Cost EMI mein total ₹83,464 dene pade (₹6,000 discount gaya + ₹2,359 fee/GST + ₹1,105 byaaj par GST = ₹9,464 extra).',
      },
      {
        title: '12 mahine ka seedha Loan',
        badge: '14% byaaj • ₹6,000 cash discount mila',
        tagline: '₹74,000 cash price par 14% loan (discount bach gaya)',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: [
          '₹6,000 ka cash discount mila (loan sirf ₹74,000 ka)',
          'Ghat-te balance par 14% yearly byaaj',
          '₹0 processing fee',
        ],
        shortsBullets: ['₹74,000 pe 14% byaaj', '₹0 processing fee'],
        customerReaction: '"₹6,644 mahina — are yeh EMI toh No-Cost EMI se bhi kam hai!"',
        bossReaction: '"₹5,731 theek hai, par 0% No-Cost EMI chipkate toh poore ₹9,464 milte!"',
        outcomeExplanation:
          'Socho: ₹74,000 par seedha 14% byaaj wala loan (total ₹79,731) bhi "0% No-Cost EMI" (total ₹83,464) se ₹3,733 sasta pada.',
      },
    ],
  },
  'in-ep2-flat-vs-reducing': {
    name: 'Ramesh Yadav',
    ageRole: '31 saal • Delivery Rider',
    needTitle: '₹1 Lakh ki nayi bike',
    customerQuote:
      '"Bhaiya, roz kaam ke liye bike leni hai. Sabse kam byaaj wala loan bata do — 10% mil jaye toh kaam ban jaye!"',
    shortsHookLine: '10% Byaaj ya 16% Byaaj — kaun-sa loan zyada mehenga hai? 90% log galat batate hain!',
    customerPriorityBadge: 'Kam % dekh kar loan lega',
    bossStickyNote:
      'Yahan asli khel hai: 10% FLAT byaaj ka matlab hai poore 3 saal tak poore ₹1,00,000 par byaaj chalega. Yeh asal mein ~18% byaaj ke barabar padta hai — yaani 16% wale bank loan se bhi mehenga!',
    conceptTag: 'Flat Byaaj vs Ghat-ta Byaaj (Reducing)',
    realWorldLesson:
      '10% Flat byaaj sunne mein 16% bank byaaj se bahut sasta lagta hai. Lekin Flat byaaj mein EMI bharne ke baad bhi poore ₹1 Lakh par hi byaaj judta rehta hai, jo asal mein ~18% padta hai.',
    borrowerDefenseTip:
      'Bike, car ya personal loan lete waqt hamesha pucho: "Yeh Flat byaaj hai ya ghat-te balance wala (Reducing) byaaj?" Hamesha Reducing balance wala loan hi chuno.',
    rbiOrTrustBadge: 'Bank ke loan paper (RBI KFS) mein asli yearly interest saaf likha hota hai',
    shortsScript: {
      hook0to3s: '10% byaaj aur 16% byaaj — inmein se kaun-sa loan zyada mehenga padega? 90% log galat jawab dete hain!',
      dilemma3to14s:
        'Ramesh ko chahiye ₹1 Lakh ki bike. Offer A: 10% Flat byaaj. Offer B: 16% ghat-te balance wala byaaj. Offer C: 13% ghat-te balance wala byaaj. Dukaan ki sabse zyada kamai kisme hogi? 3... 2... 1... comment mein batao!',
      twistReveal20to36s:
        'Agar aapne 16% socha toh aap bhi chakma kha gaye! 16% wale loan mein har EMI ke saath loan kam hota hai toh byaaj bhi kam hota hai — total byaaj ₹26,565. Par 10% Flat mein aakhiri mahine tak poore ₹1 Lakh par byaaj lagta hai — ₹30,000 byaaj + ₹2,500 file charge = ₹32,500!',
      bachavMantra36to48s:
        'Yaad rakho: Bike ya gaadi ke loan mein kabhi "Flat rate" ka chhota number dekh kar khush mat hona — hamesha Reducing rate hi puchna!',
      commentBait: 'Sach batana — pehle aapne A socha tha ya B? Comment karo!',
    },
    options: [
      {
        title: '10% Flat Bike Loan',
        badge: '10% Flat • 3 saal',
        tagline: 'Sunne mein sirf 10%, par asal mein ~18% padta hai',
        displayPaymentLabel: 'har mahine (36 mahine)',
        finePrint: [
          'Poore ₹1 Lakh par poore 3 saal tak seedha 10% byaaj',
          'EMI bharne par bhi byaaj kam nahi hota',
          '₹2,500 file charge alag se',
        ],
        shortsBullets: ['Poore ₹1 Lakh pe 10% Flat', '₹2,500 file charge alag'],
        customerReaction: '"Sirf 10%?! Are bhaiya, bank wale toh 16% bol rahe the — yahi pass kar do!"',
        bossReaction: '"Wah bhai wah! 10% sun ke khush ho gaya, aur humne ₹32,500 kama liye — 16% wale se bhi zyada!"',
        outcomeExplanation:
          '10% Flat byaaj mein 3 saal ka seedha ₹30,000 byaaj + ₹2,500 file charge = ₹32,500 lage, jabki 16% Reducing loan mein sirf ₹26,565 lagte.',
      },
      {
        title: '16% Ghat-te Balance wala Loan',
        badge: '16% Reducing • 3 saal',
        tagline: 'Number 16% bada dikhta hai, par byaaj bache hue paise par hi lagta hai',
        displayPaymentLabel: 'har mahine (36 mahine)',
        finePrint: [
          'Ghat-te balance par 16% yearly byaaj',
          'Har EMI ke saath asli loan aur byaaj dono kam hote hain',
          '₹0 file charge',
        ],
        shortsBullets: ['16% Reducing Balance', 'Har mahine byaaj kam hota hai'],
        customerReaction: '"16% sunne mein thoda zyada hai, par chalo bike aa jayegi."',
        bossReaction: '"Chakma kha gaye! 16% wale se zyada kamai toh 10% Flat wale loan mein thi!"',
        outcomeExplanation:
          'Reducing Balance loan mein jaise-jaise aap EMI bharte ho, bacha hua loan kam hota jata hai — isliye 16% wala loan bhi 10% Flat se sasta padta hai.',
      },
      {
        title: '13% Seedha Bank Loan',
        badge: '13% Reducing • 3 saal',
        tagline: 'Saaf aur sabse sasta bank loan',
        displayPaymentLabel: 'har mahine (36 mahine)',
        finePrint: ['Ghat-te balance par 13% yearly byaaj', '₹0 processing fee', 'Teeno mein sabse kam total kharch'],
        shortsBullets: ['13% Reducing Balance', '₹0 processing fee'],
        customerReaction: '"Are wah, ₹3,369 mahina aur koi extra charge bhi nahi!"',
        bossReaction: '"Itni bhalai kyun kar rahe ho?! Seedhe ₹11,202 ki kamai chhod di!"',
        outcomeExplanation:
          '13% Reducing balance par total byaaj ₹21,298 banta hai — jo 10% Flat loan (₹32,500) se seedha ₹11,202 sasta hai.',
      },
    ],
  },
  'in-ep3-loan-app-7day': {
    name: 'Sunita Devi',
    ageRole: '42 saal • Housewife',
    needTitle: 'Hospital ka urgent bill',
    customerQuote:
      '"Bete ki tabiyat kharab hai, aaj raat hi ₹10,000 chahiye. Bank band hain — bas bina kagaz ke turant paise dilwa do!"',
    shortsHookLine: '₹10,000 ka "7-Day Loan App" — haath mein aaye ₹7,500, wapas maang liye ₹17,500!',
    customerPriorityBadge: 'Aaj raat turant paise chahiye',
    bossStickyNote:
      '7-din wale loan apps pehle hi ₹2,500 fee kaat kar haath mein sirf ₹7,500 bhejte hain. Aur 7 din mein poore ₹10,000 na de paane par har hafte ₹1,500 late fee jodte jate hain.',
    conceptTag: '7-Day Instant Loan App ka jaal',
    realWorldLesson:
      'Farzi 7-din wale loan apps pehle hi 25–30% paisa kaat lete hain (₹7,500 de kar ₹17,500 vasoolte hain) aur ek hafte mein paisa na dene par bhari fine lagate hain aur phone contacts par call karke pareshan karte hain.',
    borrowerDefenseTip:
      'Kisi bhi anjaan app se loan lene se pehle check karo ki woh RBI se approved Bank ya NBFC hai ya nahi — aur kabhi bhi app ko apne phone contacts ya gallery ki permission mat do.',
    rbiOrTrustBadge: 'Anjaan app ko phone contacts aur gallery ki permission kabhi mat do',
    shortsScript: {
      hook0to3s: '₹10,000 ka loan liya, account mein aaye sirf ₹7,500 — aur wapas bharne pade ₹17,500! Kaise?',
      dilemma3to14s:
        'Sunita ji ko hospital ke liye aaj raat ₹10,000 chahiye. Offer A: Bank ka chhota loan. Offer B: 12 mahine ka personal loan. Offer C: "7-Day Instant Loan App". Sabse zyada vasooli kahan hogi? 3... 2... 1...',
      twistReveal20to36s:
        'Offer C mein pehle hi ₹2,500 fee kat gayi — haath mein aaye sirf ₹7,500! 7 din mein ₹10,000 nahi de payin toh 5 hafte tak ₹1,500 har hafte late fee judti gayi — total ₹17,500 bharne pade, yaani ₹7,500 par ₹10,000 extra!',
      bachavMantra36to48s:
        'Yaad rakho: 7-din wale farzi loan apps se hamesha door raho, aur kisi bhi loan app ko apne phone contacts ya photos ki permission mat do.',
      commentBait: 'Kya aapke phone par bhi aise instant loan wale messages aate hain? Comment mein likho!',
    },
    options: [
      {
        title: 'Bank ka chhota Loan',
        badge: '6 mahine • 16% yearly',
        tagline: '6 aasaan EMIs, koi dhamki ya pareshani nahi',
        displayPaymentLabel: 'har mahine (6 mahine)',
        finePrint: ['16% yearly byaaj', 'Poore ₹10,000 account mein aayenge', 'Pehle se koi paisa nahi katega'],
        shortsBullets: ['16% yearly byaaj', 'Poore ₹10,000 account mein'],
        customerReaction: '"₹1,745 mahina aaram se bhar doongi bhaiya, bahut shukriya!"',
        bossReaction: '"Sirf ₹472 ki kamai?! Dukaan kholi hai ya seva kendra?!"',
        outcomeExplanation: 'Bank ka 6 mahine wala loan sirf ₹472 byaaj mein pura ho jata hai — ekdum safe aur sasta.',
      },
      {
        title: '12 mahine ka Personal Loan',
        badge: '12 mahine • 32% yearly',
        tagline: 'Byaaj zyada hai, par chukane ke liye pura 1 saal milega',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['32% yearly Reducing byaaj', '12 chhoti EMIs', 'RBI se approved company'],
        shortsBullets: ['32% yearly byaaj', '12 chhoti EMIs'],
        customerReaction: '"Byaaj thoda zyada hai, par mahine ki EMI chhoti hai toh de doongi."',
        bossReaction: '"₹1,817 theek hai — par 7-day app toh seedhe ₹10,000 nikal leta!"',
        outcomeExplanation: '32% yearly wala mehenga loan bhi 7-day app ke mukable 5 guna sasta padta hai.',
      },
      {
        title: '7-Day Turant App Loan',
        badge: '7 din • har hafte late fee',
        tagline: '2 minute mein cash, par 25% pehle katega + har hafte fine',
        displayPaymentLabel: 'har hafte ki late fee',
        finePrint: [
          '₹2,500 (25%) pehle hi katenge — haath mein sirf ₹7,500 aayenge',
          '7 din mein poore ₹10,000 wapas maange jayenge',
          'Late hone par har hafte ₹1,500 fine (5 hafte tak)',
        ],
        shortsBullets: ['₹2,500 pehle kate (₹7,500 cash)', '₹1,500 har hafte late fee'],
        customerReaction: '"Are ₹10,000 ka loan bola tha, account mein ₹7,500 hi aaye... aur 7 din mein poora kaise doon?!"',
        bossReaction: '"₹7,500 de kar ₹17,500 vasool liye — seedhe ₹10,000 ki kamai! Yahi hai 7-day app ka asli jaal!"',
        outcomeExplanation:
          '₹2,500 pehle hi kat gaye (haath mein sirf ₹7,500 mile) aur ₹10,000 + 5 hafte ka ₹7,500 fine = total ₹17,500 bharne pade, yaani ₹10,000 extra!',
      },
    ],
  },
  'in-ep4-credit-card-min-due': {
    name: 'Amit Sharma',
    ageRole: '25 saal • First Job (₹28,000 mahina)',
    needTitle: '₹40,000 ka Credit Card bill',
    customerQuote:
      '"Is mahine salary khatam ho gayi! Card bill pe Minimum Due sirf ₹2,000 likha hai — har mahine yahi bharta rahoon toh koi dikkat nahi hai na?"',
    shortsHookLine: 'Credit Card ka sirf "Minimum Due" bharne ka sach — ₹40,000 ka bill ban gaya ₹1,31,449!',
    customerPriorityBadge: 'Sirf Minimum Due bharna chahta hai',
    bossStickyNote:
      'Banks ka sabse pasandida customer! Minimum Due (5%) bharne se sirf late fee bachti hai, par bache hue bill par 42% yearly byaaj (3.5% har mahine) aur us byaaj par 18% GST lagataar judta rehta hai.',
    conceptTag: 'Credit Card Minimum Due ka jaal',
    realWorldLesson:
      'Minimum Due bharne se sirf late fee nahi lagti, lekin bache hue bill par 42% yearly byaaj (3.5% mahina) + byaaj par 18% GST chalta rehta hai. Isse ₹40,000 ka bill khatam hone mein ~10.6 saal aur ₹1,31,449 lag jate hain.',
    borrowerDefenseTip:
      'Credit Card ka hamesha pura bill (Total Due) bharo. Agar kisi mahine poore paise na hon, toh Minimum Due bharne ke bajay us bill ko kam byaaj wali fixed EMI mein convert karwa lo.',
    rbiOrTrustBadge: 'Dhyan rakho: Card ke byaaj par har mahine 18% GST bhi alag se judta hai',
    shortsScript: {
      hook0to3s: 'Agar aap Credit Card ka sirf "Minimum Due" bharte ho — toh ₹40,000 ka bill ₹1,31,449 ban jata hai! Dekho kaise...',
      dilemma3to14s:
        'Amit ka card bill hai ₹40,000. Offer A: Sirf 5% Minimum Due bharna (42% byaaj + GST). Offer B: 12 mahine ki Card EMI (16%). Offer C: 24 mahine ka Personal Loan (20%). Bank sabse zyada paisa kisme banayega? 3... 2... 1...',
      twistReveal20to36s:
        'Pehle mahine ₹2,000 Minimum Due mein ₹1,400 toh sirf byaaj tha aur ₹252 GST alag — yaani asli bill sirf ₹600 kam hua! Pura bill utarne mein 127 mahine (~10.6 saal) lage: ₹77,499 byaaj + ₹13,950 GST = total ₹1,31,449!',
      bachavMantra36to48s:
        'Yaad rakho: Minimum Due ek bahut bada jaal hai. Hamesha Total Due bharo, ya dikkat ho toh bill ko sasti EMI mein badalwa lo!',
      commentBait: 'Kya aapko pata tha ki Minimum Due bharne par 42% byaaj aur 18% GST lagta hai? Comment karo!',
    },
    options: [
      {
        title: 'Sirf 5% Minimum Due bharna',
        badge: '42% yearly + 18% GST',
        tagline: 'Shuruat mein ₹2,000 mahina, par 10 saal tak bill khinchega',
        displayPaymentLabel: 'shuruati Minimum Due (+GST)',
        finePrint: [
          'Bache hue bill par har mahine 3.5% byaaj (yearly 42%) + 18% GST',
          'Pehle mahine ₹1,400 byaaj + ₹252 GST laga, asli bill ghata sirf ₹600',
          'Pura ₹40,000 khatam hone mein 127 mahine (~10.6 saal) lagenge',
        ],
        shortsBullets: ['42% byaaj + 18% GST', '~10.6 saal tak bill chalega'],
        customerReaction: '"Sirf ₹2,000 ke aaspaas dena hai?! Badhiya, is weekend phir doston ke saath party!"',
        bossReaction: '"Pakda gaya! ~10.6 saal tak Minimum Due bharte-bharte ₹40,000 ke bill par ₹77,499 byaaj + ₹13,950 GST = ₹91,449 extra de jayega!"',
        outcomeExplanation:
          '5% Minimum Due bharne par pura bill khatam hone mein 127 mahine (~10.6 saal) lage — ₹77,499 byaaj aur ₹13,950 GST mila kar total ₹1,31,449 chukane pade (3 guna se bhi zyada).',
      },
      {
        title: '12 mahine ki Card EMI',
        badge: '16% yearly • Fixed EMI',
        tagline: '1 saal mein pura bill khatam',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['16% yearly Reducing byaaj', '12 mahine mein pura bill zero', 'Har mahine ki fixed EMI'],
        shortsBullets: ['16% yearly byaaj', '12 mahine mein bill khatam'],
        customerReaction: '"₹3,629 mahina thoda tight padega, par 1 saal mein jhanjhat khatam ho jayega."',
        bossReaction: '"Are! Sirf ₹3,551 le kar chhod diya? Minimum Due mein isse 25 guna zyada kamai hoti!"',
        outcomeExplanation:
          'Card bill ko 16% fixed EMI mein badalne par sirf ₹3,551 byaaj laga — Minimum Due (₹91,449 extra) ke mukable ₹87,898 ki seedhi bachat.',
      },
      {
        title: '24 mahine ka Personal Loan',
        badge: '20% yearly • 2 saal',
        tagline: 'Chhoti EMI aur 2 saal mein pakka khatam',
        displayPaymentLabel: 'har mahine (24 mahine)',
        finePrint: ['20% yearly byaaj', '24 barabar EMIs', 'Byaaj ke upar byaaj nahi judega'],
        shortsBullets: ['20% yearly byaaj', '24 mahine mein pura khatam'],
        customerReaction: '"₹2,036 mahina toh meri salary mein aaram se nikal jayega!"',
        bossReaction: '"₹8,860 theek hai, par Minimum Due mein isse 10 guna zyada paisa nikalta!"',
        outcomeExplanation:
          '₹2,036 mahine wale fixed loan mein 2 saal mein pura loan utar gaya aur sirf ₹8,860 extra lage — jabki Minimum Due mein ~10.6 saal aur ₹91,449 extra lagte.',
      },
    ],
  },
  'in-ep5-home-loan-tenure': {
    name: 'Neha & Vikram',
    ageRole: '30 saal • Married Couple',
    needTitle: '₹40 Lakh ka pehla ghar',
    customerQuote:
      '"Hamara pehla ghar final ho gaya! Bas mahine ki EMI jitni kam ho sake kar do — ₹3,800 bhi bach gaye toh ghar ke liye naya sofa aa jayega!"',
    shortsHookLine: 'Mahine ke sirf ₹3,804 bachane ke chakkar mein ₹29.5 Lakh ka nuksaan — Home Loan ka asli sach!',
    customerPriorityBadge: 'Sabse chhoti EMI chahiye',
    bossStickyNote:
      'Yahan lakhon ki kamai hai: 20 saal ki jagah 30 saal ka Home Loan do. Mahine ki EMI sirf ₹3,804 kam dikhegi, par bank ko ₹29.5 Lakh (₹29,49,197) EXTRA byaaj milega!',
    conceptTag: 'Home Loan kitne saal ka lein (20 vs 30 saal)',
    realWorldLesson:
      'Home loan ko 20 saal se kheench kar 30 saal karne par mahine ki EMI sirf ₹3,804 kam hoti hai, lekin total byaaj ₹29.5 Lakh badh jata hai — yaani ₹40 Lakh ke ghar ke liye ₹1.16 Crore bharne padte hain.',
    borrowerDefenseTip:
      'Home loan kam saal ka rakho, ya har saal bas 1 extra EMI jama kar do — isse 20 saal wala 9% loan kareeb 16.6 saal mein khatam ho jata hai aur ~₹9.26 Lakh byaaj bachta hai.',
    rbiOrTrustBadge: 'RBI Rule: Floating Home Loan beech mein kabhi bhi bina kisi extra charge ke jama kar sakte hain',
    shortsScript: {
      hook0to3s: 'Har mahine sirf ₹3,804 bachane ke chakkar mein is couple ne bank ko ₹29.5 Lakh extra de diye — kaise?',
      dilemma3to14s:
        'Neha aur Vikram ko chahiye ₹40 Lakh ka Home Loan 9% byaaj par. Offer A: 15 saal. Offer B: 20 saal. Offer C: 30 saal. Bank ki sabse moti kamai kisme hogi? 3... 2... 1...',
      twistReveal20to36s:
        '20 saal ki EMI ₹35,989 hai aur 30 saal ki ₹32,185 — farq sirf ₹3,804 mahina! Par 30 saal mein total byaaj ho gaya ₹75.87 Lakh! Yaani ₹40 Lakh ke ghar ke badle ₹1.16 Crore de diye!',
      bachavMantra36to48s:
        'Yaad rakho: Thodi-si kam EMI dekh kar 30 saal ka loan mat lo. Aur har saal thoda extra paisa jama karte raho — Home Loan mein is par koi charge nahi lagta!',
      commentBait: 'Aap Home Loan lete toh 20 saal chunte ya 30 saal? Comment mein batao!',
    },
    options: [
      {
        title: '15 saal ka Home Loan',
        badge: '15 saal • 9% yearly',
        tagline: 'EMI thodi badi, par lakhon ki bachat',
        displayPaymentLabel: 'har mahine (15 saal)',
        finePrint: ['9% floating byaaj', '15 saal mein ghar poori tarah loan-free', 'Teeno mein sabse kam byaaj'],
        shortsBullets: ['9% byaaj • 15 saal', 'Sabse kam total byaaj'],
        customerReaction: '"₹40,571 mahina thoda bhari hai, par 15 saal mein ghar poora apna ho jayega!"',
        bossReaction: '"₹33.03 Lakh byaaj? Are 30 saal wala dete toh seedhe ₹75.87 Lakh milte!"',
        outcomeExplanation:
          '15 saal ke loan mein ₹33.03 Lakh byaaj lagta hai — 30 saal wale loan (₹75.87 Lakh) ke mukable seedhe ₹42.84 Lakh ki bachat.',
      },
      {
        title: '20 saal ka Home Loan',
        badge: '20 saal • 9% yearly',
        tagline: 'Theek-thaak EMI aur sahi time',
        displayPaymentLabel: 'har mahine (20 saal)',
        finePrint: ['9% floating byaaj', '240 mahine ki EMIs', 'Beech mein paisa jama karna bilkul free'],
        shortsBullets: ['9% byaaj • 20 saal', 'Theek-thaak EMI'],
        customerReaction: '"₹35,989 mahina theek hai, hum dono mil kar sambhal lenge."',
        bossReaction: '"₹46.37 Lakh theek hai, par 30 saal kar dete toh ₹29.5 Lakh aur aa jate!"',
        outcomeExplanation:
          '20 saal mein total byaaj ₹46.37 Lakh lagta hai — lekin ise 30 saal kheenchte hi byaaj badh kar ₹75.87 Lakh ho jata hai.',
      },
      {
        title: '30 saal ka Sabse Kam EMI Loan',
        badge: '30 saal • byaaj ka pahaad',
        tagline: 'Sirf ₹3,804 kam EMI ke liye 10 saal extra EMIs',
        displayPaymentLabel: 'har mahine (30 saal)',
        finePrint: [
          'Poore 360 mahino (30 saal) tak 9% byaaj',
          'Shuru ke 10 saal mein zyadatar EMI sirf byaaj mein jati hai',
          'Mahine ki EMI sabse kam (₹32,185)',
        ],
        shortsBullets: ['EMI sirf ₹3,804 kam', 'Poore 30 saal (360 mahine) chalega'],
        customerReaction: '"Are wah! ₹32,185 mahina! Ab toh ghar mein naya sofa aur AC dono aa jayenge!"',
        bossReaction: '"Jackpot! ₹40 Lakh ka loan de kar ₹1.16 Crore wapas aayenge — ₹75.87 Lakh seedha byaaj!"',
        outcomeExplanation:
          'Mahine ke ₹3,804 bachane ke liye loan 10 saal aur lamba kheencha — natija ₹29.5 Lakh (₹29,49,197) extra byaaj gaya.',
      },
    ],
  },
  'in-ep6-meter-byaaj': {
    name: 'Ramlal Chacha',
    ageRole: '48 saal • Kirane ki Dukaan',
    needTitle: 'Tyohaar ke liye dukaan ka saaman',
    customerQuote:
      '"Diwali ke liye dukaan mein saaman bharna hai beta! Bank wale 18% bol rahe hain — mohalle ke seth ji toh sirf 5% par de rahe hain, wahi sasta hai na?"',
    shortsHookLine: '"5% Byaaj" ya "18% Bank Loan" — Chacha ji ne 5% chuna aur 6 guna zyada paise bhar baithe! Kyun?',
    customerPriorityBadge: 'Mahine aur saal ke byaaj mein confuse',
    bossStickyNote:
      'Yahan bolne ka farq hai: Bank hamesha "saal ka" byaaj (18% yearly) batata hai, jabki market ke seth ji "mahine ka" byaaj (5% har mahine) bolte hain. 5% × 12 mahine = seedha 60% saal ka byaaj!',
    conceptTag: 'Mahine ka 5% Byaaj = Saal ka 60%',
    realWorldLesson:
      'Market mein private byaaj dene wale aksar "3 rupaye ya 5 rupaye saikda" yaani har mahine ka byaaj batate hain. Mahine ke byaaj ko 12 se multiply karo — 5% mahina asal mein saal ka 60% byaaj hota hai!',
    borrowerDefenseTip:
      'Jab bhi koi 2%, 3% ya 5% byaaj bole toh turant pucho: "Yeh mahine ka hai ya poore saal ka?" Mahine wale number ko 12 se multiply karke hi bank se compare karo.',
    rbiOrTrustBadge: 'Shopkeepers ko bank se Mudra Loan 10% se 18% yearly byaaj par mil jata hai',
    shortsScript: {
      hook0to3s: 'Chacha ji ne 18% wala bank loan chhod diya kyunki seth ji sirf "5% byaaj" bol rahe the — aur yahin badi galti ho gayi!',
      dilemma3to14s:
        'Chacha ji ko dukaan ke liye 1 saal ko ₹50,000 chahiye. Offer A: 18% yearly Bank Loan. Offer B: "Sirf 5% mahina" Meter Byaaj. Offer C: 24% yearly Finance Loan. Sabse zyada vasooli kisme hogi? 3... 2... 1...',
      twistReveal20to36s:
        '5% sunne mein 18% se bahut kam laga — par woh 5% HAR MAHINE ka tha! 5 × 12 = 60% saal ka! Jahan 18% bank loan mein poore saal ka sirf ₹5,008 byaaj lagta, wahan 5% mahine wale mein poore ₹30,000 byaaj chala gaya — 6 guna zyada!',
      bachavMantra36to48s:
        'Yaad rakho: Jab bhi koi 3% ya 5% byaaj bole, turant use 12 se multiply karo! Mahine aur saal ke byaaj ka farq khud bhi samjho aur gharwalon ko bhi batao.',
      commentBait: 'Kya aapke aaspaas bhi aise hi 3% ya 5% mahine par paisa chalta hai? Comment mein batao!',
    },
    options: [
      {
        title: 'Bank Dukaan Loan (18% saal ka)',
        badge: 'Poore saal ka 18% • Safe',
        tagline: 'Saal bhar ka hisaab, sabse kam byaaj',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['Ghat-te balance par 18% yearly byaaj', 'Poore saal ka byaaj sirf ₹5,008', 'Poori tarah safe bank loan'],
        shortsBullets: ['18% poore saal ka byaaj', 'Total byaaj sirf ₹5,008'],
        customerReaction: '"Are beta, main toh 18% sun ke darr gaya tha — poore saal ka byaaj toh sirf ₹5,008 hi nikla!"',
        bossReaction: '"Sirf ₹5,008?! Tumne Chacha ko mahine aur saal ka farq kyun samjha diya?!"',
        outcomeExplanation: '18% yearly Reducing bank loan mein poore 1 saal ka sirf ₹5,008 byaaj lagta hai.',
      },
      {
        title: '"Sirf 5%" Mahine wala Byaaj',
        badge: '5% har mahine (= 60% saal ka)',
        tagline: 'Sunne mein chhota 5%, par saal ka seedha 60% byaaj',
        displayPaymentLabel: 'har mahine sirf byaaj (loan baki)',
        finePrint: [
          'Har mahine ₹2,500 sirf byaaj jayega (5% × 12 = 60% yearly)',
          'Saal bhar mein ₹30,000 byaaj doge, aur ₹50,000 ka asli loan phir bhi baki rahega',
          'Ek mahina chook gaye toh byaaj ke upar bhi byaaj lagega',
        ],
        shortsBullets: ['5% har mahine = 60% saal ka', '₹30,000 toh sirf byaaj'],
        customerReaction: '"Haan beta, 5% toh 18% se bahut kam hai! ...Are yeh har mahine ₹2,500 sirf byaaj dena hai?!"',
        bossReaction: '"Kya chaal chali! 5% mahina = 60% saal ka! ₹50,000 par seedhe ₹30,000 ki kamai!"',
        outcomeExplanation:
          '5% har mahine ka matlab hai 60% saal ka — Chacha ne ₹50,000 ke loan par 1 saal mein ₹30,000 sirf byaaj bhara (bank se 6 guna zyada).',
      },
      {
        title: 'Finance Company Loan (24% saal ka)',
        badge: 'Poore saal ka 24% • 12 mahine',
        tagline: 'Jaldi pass hota hai, yearly byaaj lagta hai',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['Ghat-te balance par 24% yearly byaaj', '12 mahine ki barabar EMIs', 'Poore saal ka byaaj ₹6,736'],
        shortsBullets: ['24% poore saal ka byaaj', 'Total byaaj ₹6,736'],
        customerReaction: '"24% thoda zyada hai, par chalo Diwali ka kaam ho jayega."',
        bossReaction: '"₹6,736 mein hi chhod diya? 5% mahine wale mein ₹30,000 ban rahe the!"',
        outcomeExplanation: '24% yearly loan bhi 5% mahine wale byaaj (60% yearly) se 4 guna se zyada sasta padta hai.',
      },
    ],
  },
  'in-ep7-hidden-fees-foreclosure': {
    name: 'Deepak Mehra',
    ageRole: '28 saal • IT Company Job',
    needTitle: '₹2 Lakh Loan (6 mahine mein band karna hai)',
    customerQuote:
      '"6 mahine baad office se bonus milega, tab pura loan ek saath band kar doonga! Abhi bas sabse kam byaaj wala loan de do!"',
    shortsHookLine: 'Sabse "kam byaaj" wale loan mein lag gaye ₹40,151 EXTRA — chhupe charges ka khel dekho!',
    customerPriorityBadge: '6 mahine mein pura loan band karega',
    bossStickyNote:
      'Agar yeh 6 mahine mein loan band kar dega, toh sirf byaaj se kamai nahi hogi. Isliye "kam 12% byaaj" dikha kar 5% file fee + ₹12,000 zabardasti ka insurance + jaldi band karne par 4% charge laga do!',
    conceptTag: 'File Fee, Insurance aur Jaldi Band Karne ka Charge',
    realWorldLesson:
      'Kam byaaj wale offer ke peeche aksar 5% processing fee, zabardasti joda gaya loan insurance, aur loan jaldi band karne ka 4–5% charge chhupa hota hai — jo jaldi loan chukane walon ko bahut mehenga padta hai.',
    borrowerDefenseTip:
      'Sign karne se pehle bank se loan ka saaf paper (RBI KFS) maango — usmein file fee, insurance aur jaldi band karne ka charge saaf likha hota hai. Faltu insurance lene se saaf mana karo.',
    rbiOrTrustBadge: 'RBI Rule: Bank ko loan paper (KFS) mein har fee pehle se likh kar deni zaroori hai',
    shortsScript: {
      hook0to3s: 'Deepak ne 12% wala sasta loan chuna aur 16% wale loan se ₹25,600 zyada gawa baitha — kaise?',
      dilemma3to14s:
        'Deepak ko ₹2 Lakh chahiye aur 6 mahine mein bonus aate hi loan band kar dega. Offer A: 12% byaaj + file fee + insurance + jaldi band karne ka charge. Offer B: 16% bina kisi fee ke. Offer C: 20% bina kisi fee ke. Sabse zyada kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        '6 mahine mein 16% wale loan ka byaaj sirf ₹14,549 laga. Par 12% wale mein ₹11,294 byaaj + ₹10,000 file fee + ₹12,000 insurance + jaldi band karne par ₹6,857 charge laga — total ₹40,151 nikal gaye!',
      bachavMantra36to48s:
        'Yaad rakho: Sirf kam byaaj mat dekho — sign karne se pehle file fee, zabardasti ke insurance aur loan jaldi band karne ke charges zaroor pucho!',
      commentBait: 'Kya kabhi loan lete waqt aapko bhi zabardasti insurance chipkaya gaya hai? Comment karo!',
    },
    options: [
      {
        title: '"Sabse Kam 12%" Special Loan',
        badge: '12% byaaj • fee aur insurance saath',
        tagline: 'Dikhne mein 12%, par 5% fee + ₹12,000 insurance + 4% early close charge',
        displayPaymentLabel: 'har mahine + chhupe charges',
        finePrint: [
          'Dikhane ke liye 12% kam byaaj',
          '5% processing fee (₹10,000) + ₹12,000 zabardasti ka insurance',
          '6 mahine mein loan band karne par bache paise ka 4% charge alag lagega',
        ],
        shortsBullets: ['₹10,000 fee + ₹12,000 insurance', 'Jaldi band karne par 4% charge'],
        customerReaction: '"12% sabse kam dikha toh sign kar diya... Are ₹22,000 fee aur insurance pehle hi jod diye?!"',
        bossReaction: '"Gazab dimaag lagaya! 6 mahine mein hi byaaj, fee, insurance aur closing charge se poore ₹40,151 pakke!"',
        outcomeExplanation:
          '12% sunne mein sabse sasta laga, par ₹10,000 fee, ₹12,000 insurance aur ₹6,857 jaldi band karne ke charge ne ise kareeb 3 guna mehenga (₹40,151) bana diya.',
      },
      {
        title: '16% Bina Fee wala Loan',
        badge: '16% byaaj • ₹0 fee',
        tagline: 'Jab chaho bina kisi charge ke band karo',
        displayPaymentLabel: 'har mahine (6 mahine mein band)',
        finePrint: ['16% yearly byaaj', '₹0 processing fee aur koi insurance nahi', 'Jaldi band karne ka ₹0 charge'],
        shortsBullets: ['16% byaaj • ₹0 fee', 'Jaldi band karna bilkul free'],
        customerReaction: '"Badhiya raha! 6 mahine baad bonus aate hi pura loan band kiya aur ek rupaya faltu nahi laga!"',
        bossReaction: '"Sirf ₹14,549?! Jab pata tha 6 mahine mein band karega, toh fee aur insurance wala loan dena tha!"',
        outcomeExplanation:
          'Koi file fee aur koi closing charge na hone se 16% loan 6 mahine mein sirf ₹14,549 byaaj mein khatam ho gaya.',
      },
      {
        title: '20% Bina Fee wala Loan',
        badge: '20% byaaj • ₹0 fee',
        tagline: 'Byaaj zyada hai, par jaldi band karne par koi fine nahi',
        displayPaymentLabel: 'har mahine (6 mahine mein band)',
        finePrint: ['20% yearly byaaj', '₹0 processing fee', 'Jaldi band karne ka ₹0 charge'],
        shortsBullets: ['20% byaaj • ₹0 fee', 'Jaldi band karne pe ₹0 charge'],
        customerReaction: '"20% zyada tha, par accha hua jaldi band karne par koi fine nahi laga."',
        bossReaction: '"₹18,250 theek hai — par 12% wale fee pack mein seedhe ₹40,151 bante!"',
        outcomeExplanation:
          '20% wala bina fee ka loan bhi 6 mahine mein band karne par "12% + fee + insurance" wale loan se aadhe se kam kharch mein nipat gaya.',
      },
    ],
  },
  'in-ep8-bnpl-cibil': {
    name: 'Bunty Kumar',
    ageRole: '21 saal • College Student',
    needTitle: '₹6,000 ki online shopping',
    customerQuote:
      '"Yaar abhi account mein paise nahi hain aur sale aaj khatam ho rahi hai! App pe Pay Later (baad mein paise do) aa raha hai — yeh toh ekdum free hota hai na?"',
    shortsHookLine: '₹6,000 ki "Buy Now Pay Later" shopping — ek date chooke toh ₹2,340 fine aur CIBIL kharab!',
    customerPriorityBadge: 'Sale khatam hone se pehle abhi kharidna hai',
    bossStickyNote:
      'Pay-Later (BNPL) ko log free udhaar samajh lete hain, jabki yeh aapke PAN card par chadha asli loan hota hai. Ek date miss hote hi ₹1,800 late/bounce charge + 36% byaaj + CIBIL score seedhe neeche!',
    conceptTag: 'Pay-Later (BNPL) ki Late Fee aur CIBIL Kharab',
    realWorldLesson:
      'Buy Now Pay Later koi free suvidha nahi hai — yeh aapke PAN card se juda asli personal loan hota hai. Ek baar payment late hone par mota fine lagta hai aur CIBIL score gir jata hai, jisse aage home ya car loan milne mein dikkat aati hai.',
    borrowerDefenseTip:
      'Pay-Later tabhi chalao jab account mein utne paise pehle se hon aur time par bill kat jaye — warna ₹500–₹1,000 ki deri bhi saalon ke liye CIBIL bigaad deti hai.',
    rbiOrTrustBadge: 'Har Pay-Later account aapki CIBIL report mein Personal Loan ke naam se dikhta hai',
    shortsScript: {
      hook0to3s: '₹6,000 ke joote "Buy Now Pay Later" pe liye — aur ek galti se CIBIL score 80 points gir gaya!',
      dilemma3to14s:
        'Bunty ko sale mein ₹6,000 ke joote lene hain. Offer A: 3 mahine ki seedhi EMI. Offer B: 6 mahine ka chhota loan. Offer C: "Free Pay-Later" (late hone par fine + 36% byaaj). Sabse zyada kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Bunty bill ki date bhool gaya! Turant ₹1,800 late aur bank bounce charge laga, upar se 36% penalty byaaj — ₹6,000 ke jooton par ₹2,340 extra gaye aur CIBIL score bhi kharab ho gaya!',
      bachavMantra36to48s:
        'Yaad rakho: Pay-Later free nahi, aapke PAN par chalne wala asli loan hai. Ek chhoti-si deri aapka CIBIL score saalon ke liye kharab kar sakti hai!',
      commentBait: 'Kya aapne kabhi check kiya ki aapke naam par koi purana Pay-Later account toh chalu nahi hai?',
    },
    options: [
      {
        title: '3 mahine ki Fixed EMI',
        badge: '15% yearly • saaf hisaab',
        tagline: 'Mamuli byaaj aur 3 mahine mein khatam',
        displayPaymentLabel: 'har mahine (3 mahine)',
        finePrint: ['15% yearly byaaj', 'Total byaaj sirf ₹151', 'CIBIL score safe rehta hai'],
        shortsBullets: ['Total byaaj sirf ₹151', 'CIBIL score safe'],
        customerReaction: '"₹2,050 teen mahine de doonga, koi tension hi nahi!"',
        bossReaction: '"₹151?! Ismein toh chai-samose ke paise bhi nahi nikle!"',
        outcomeExplanation: '3 mahine ki seedhi EMI mein sirf ₹151 byaaj laga aur CIBIL par koi aanch nahi aayi.',
      },
      {
        title: '6 mahine ka Chhota Loan',
        badge: '24% yearly • 6 mahine',
        tagline: 'Chhoti fixed EMIs, koi achanak bada fine nahi',
        displayPaymentLabel: 'har mahine (6 mahine)',
        finePrint: ['24% yearly byaaj', '6 chhoti EMIs', 'Koi bhari bounce trap nahi'],
        shortsBullets: ['24% yearly byaaj', '6 chhoti EMIs'],
        customerReaction: '"₹1,071 mahina toh meri pocket money se aaram se nikal jayega."',
        bossReaction: '"₹427 theek hai, par Pay-Later ki late fee mein ₹2,340 seedhe aate!"',
        outcomeExplanation: '24% wala 6 mahine ka loan bhi sirf ₹427 byaaj leta hai — Pay-Later ki late fee se 5 guna kam.',
      },
      {
        title: '"Free" Buy Now Pay Later',
        badge: 'Late fee + CIBIL ka nuksaan',
        tagline: 'Abhi ₹0 do, par 1 din late hote hi bhari fine + 36% byaaj',
        displayPaymentLabel: 'Pay-Later bill (late hone par fine)',
        finePrint: [
          'Date nikalte hi ₹1,800 late fee aur bank bounce charge',
          'Bache hue bill par 36% yearly penalty byaaj',
          'CIBIL report mein default darj (score 80 points gira)',
        ],
        shortsBullets: ['Late pe ₹1,800 fine + 36%', 'CIBIL score 80 points gira'],
        customerReaction: '"Are 1 click mein joote order ho gaye... Oh! Message aaya ₹1,800 fine laga aur CIBIL gir gaya?!"',
        bossReaction: '"Ha-ha! ₹6,000 ke jooton par ₹2,340 ki kamai! Yahi hai Pay-Later ka asli khel!"',
        outcomeExplanation:
          'Bas ek date bhoolne se ₹1,800 late/bounce charge + ₹540 byaaj laga (total ₹2,340 extra) aur CIBIL score bhi kharab ho gaya.',
      },
    ],
  },
  'in-ep9-gold-loan-bullet': {
    name: 'Kavita Joshi',
    ageRole: '38 saal • Boutique chalati hain',
    needTitle: '₹1.5 Lakh ka Gold Loan',
    customerQuote:
      '"Shaadi ke season ke liye nayi silai machines lagani hain. Gold rakh kar ₹1.5 Lakh chahiye — bas har mahine kam se kam paise dene padein!"',
    shortsHookLine: 'Gold Loan ki "chhoti EMI" ka sach — poore saal paise bharne ke baad bhi loan ₹1 kam nahi hua!',
    customerPriorityBadge: 'Har mahine sabse kam paise dene hain',
    bossStickyNote:
      'Inhein "sirf byaaj" wala (Bullet) Gold Loan do! Har mahine bas ₹2,250 bharengi — lekin 12 mahine baad bhi pura ₹1,50,000 loan ek saath wapas dena hoga, warna ₹6,000 renewal fee ya gold neelaam hone ka darr!',
    conceptTag: 'Gold Loan mein "Sirf Byaaj" (Bullet) ka jaal',
    realWorldLesson:
      'Bullet Gold Loan mein aap har mahine sirf byaaj bharte ho, asli loan mein se ₹1 bhi kam nahi hota. Saal pura hone par poore ₹1.5 Lakh ek saath na juta paane par phir se fee deni padti hai ya gehne phans jate hain.',
    borrowerDefenseTip:
      'Gold loan lete samay bank ka EMI plan chuno, ya har mahine byaaj ke saath thoda-thoda asli loan ka paisa bhi jama karte raho taaki saal ke aakhir mein gehne aasaani se chhoot jayein.',
    rbiOrTrustBadge: 'Sarkari aur bade banks mein Gold Loan (9–11%) bahar se kaafi sasta milta hai',
    shortsScript: {
      hook0to3s: 'Kavita ji ne 1 saal tak har mahine Gold Loan ke paise bhare — phir bhi unka loan ₹1 bhi kam nahi hua! Kaise?',
      dilemma3to14s:
        'Kavita ji ko ₹1.5 Lakh ka Gold Loan chahiye. Offer A: Bank ka 11% EMI Gold Loan. Offer B: "Sirf ₹2,250 mahina" wala Bullet Gold Loan (18% sirf byaaj). Offer C: 15% EMI Gold Loan. Sabse badi kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Offer B mein har mahine ke ₹2,250 sirf byaaj tha — asli loan mein se ₹1 bhi kam nahi hua! Saal bhar mein ₹27,000 bharne ke baad bhi ₹1.5 Lakh pura baki tha, upar se ₹6,000 file aage badhane ki fee — total ₹33,000 chale gaye!',
      bachavMantra36to48s:
        'Yaad rakho: Sirf byaaj wale Gold Loan mein karz kabhi kam nahi hota. Hamesha EMI wala bank Gold Loan lo ya har mahine thoda asli loan bhi jama karte raho.',
      commentBait: 'Kya aapke ghar ya jaan-pehchan mein kisi ne aisa Gold Loan liya hai? Unhein yeh zaroor batayein!',
    },
    options: [
      {
        title: 'Bank 11% EMI Gold Loan',
        badge: '11% yearly • Safe EMI',
        tagline: 'Har mahine loan kam hoga aur saal ke aakhir mein gold wapas',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['11% yearly bank byaaj', '12 mahine mein loan pura khatam', 'Gold poori tarah safe'],
        shortsBullets: ['11% bank byaaj', '12 mahine mein loan khatam'],
        customerReaction: '"₹13,257 mahina hai, par saal pura hote hi mere gehne wapas ghar aa jayenge!"',
        bossReaction: '"Sirf ₹9,087 byaaj?! Sirf-byaaj wale Gold Loan mein seedhe ₹33,000 bante!"',
        outcomeExplanation:
          'Bank ka EMI Gold Loan sirf ₹9,087 byaaj mein pura loan khatam karke gehne wapas dila deta hai.',
      },
      {
        title: 'Bullet Gold Loan (Sirf Byaaj)',
        badge: '18% byaaj • saal baad pura paisa ek saath',
        tagline: 'Mahine ke sirf ₹2,250, par asli loan ₹1 bhi kam nahi hoga',
        displayPaymentLabel: 'har mahine (sirf byaaj)',
        finePrint: [
          '18% yearly sirf byaaj jayega (asli loan ₹0 kam hoga)',
          '12 mahine poore hote hi ₹1,50,000 ek saath dene honge',
          'Ek saath na de paane par ₹6,000 renewal fee aur neelaami ka darr',
        ],
        shortsBullets: ['Asli loan ₹0 kam hoga', 'Saal baad ₹1.5L ek saath + ₹6,000 fee'],
        customerReaction: '"Sirf ₹2,250 mahina?! Yeh toh bada aasaan hai... par saal ke aakhir mein ek saath ₹1.5 Lakh kahan se laoongi?!"',
        bossReaction: '"Shaandaar! ₹27,000 byaaj + ₹6,000 renewal fee = ₹33,000 ki kamai aur gold bhi abhi hamare locker mein!"',
        outcomeExplanation:
          '12 mahine tak ₹2,250 bharne ke baad bhi ₹1.5 Lakh ka asli loan pura ka pura baki raha — total ₹33,000 extra gaye aur gehne chhootne ki tension alag.',
      },
      {
        title: '15% EMI Gold Loan',
        badge: '15% yearly • EMI Plan',
        tagline: 'Byaaj thoda zyada, par har EMI mein loan khatam hota hai',
        displayPaymentLabel: 'har mahine (12 mahine)',
        finePrint: ['Ghat-te balance par 15% yearly byaaj', 'Har EMI ke saath asli loan kam hota hai', '12 mahine mein loan ₹0'],
        shortsBullets: ['15% yearly EMI', '12 mahine mein loan ₹0'],
        customerReaction: '"₹13,539 mahina thoda zyada hai, par kam se kam saal baad gehne toh chhoot jayenge."',
        bossReaction: '"₹12,465 theek hai, par Bullet Gold Loan mein isse dhai guna zyada kamai thi!"',
        outcomeExplanation:
          'EMI plan mein har mahine asli loan ghat-ta hai, isliye 15% EMI bhi 18% sirf-byaaj wale loan se ₹20,535 sasta padta hai.',
      },
    ],
  },
  'in-ep10-final-combo': {
    name: 'Vikas Dubey',
    ageRole: '35 saal • Private Job',
    needTitle: 'Behen ki shaadi ke liye ₹3 Lakh',
    customerQuote:
      '"Agle hafte shaadi hai bhai! Kagaz padhne ka bilkul time nahi hai — bas EMI ₹8,500 ke aaspaas rakho aur batao kahan sign karna hai!"',
    shortsHookLine: 'Aakhiri Test: ₹3 Lakh ka Shaadi Loan — EMI lagbhag barabar, par ₹1.21 Lakh ka farq!',
    customerPriorityBadge: 'Aakhiri Round • Bina kagaz padhe sign karega',
    bossStickyNote:
      'Aakhiri bada shikaar! Ismein chaaron cheezein ek saath jod do: 4 saal ki jagah 5 saal ka lamba time + 20% byaaj + 6% file fee (₹18,000) + ₹15,000 insurance + har mahine ₹450 ka faltu charge!',
    conceptTag: 'Aakhiri Test: Kam EMI ki aad mein 4 chhupe charges',
    realWorldLesson:
      'Jab koi jaldbaazi mein sirf mahine ki EMI dekh kar bina padhe sign kar deta hai, toh lamba time + zyada byaaj + file fee + insurance + har mahine ka chhota charge mil kar ₹3 Lakh ke loan ko ₹5.37 Lakh bana dete hain.',
    borrowerDefenseTip:
      'Chahe jitni bhi jaldi ho, sign karne se pehle bas 2 minute ruk kar 3 cheezein zaroor dekho: (1) yearly byaaj rate, (2) file fee aur insurance, aur (3) aakhir tak total kitna paisa bharna padega.',
    rbiOrTrustBadge: 'Sign karne se pehle hamesha pucho: "Aakhir tak meri jeb se total kitna paisa jayega?"',
    shortsScript: {
      hook0to3s: 'In dono loans ki EMI lagbhag barabar hai — ₹8,398 aur ₹8,657! Phir bhi ek loan ₹1.21 Lakh zyada mehenga hai! Pehchano kaun-sa?',
      dilemma3to14s:
        'Vikas ko shaadi ke liye ₹3 Lakh chahiye aur woh kagaz nahi padhega. Offer A: 4 saal ka Bank Loan (₹7,900 mahina). Offer B: 4 saal ka Personal Loan (₹8,657 mahina). Offer C: 5 saal ka "Special Shaadi Pack" (₹8,398 mahina). Sabse badi kamai kisme? 3... 2... 1...',
      twistReveal20to36s:
        'Offer C ki EMI Offer B se bhi kam dikhi — par usmein 5 saal ka lamba time, 20% byaaj, ₹18,000 file fee, ₹15,000 insurance aur har mahine ₹450 ka faltu charge juda tha! ₹3 Lakh ke loan par ₹2.37 Lakh extra nikal gaye!',
      bachavMantra36to48s:
        'Yaad rakho: Jaldbaazi mein kabhi sirf mahine ki EMI dekh kar sign mat karo. Bas 2 minute ruk kar total chukane wali rakam check karo — lakhon bachenge!',
      commentBait: 'Aapne 10 mein se kitne loan ke jaal sahi pakde? Comment mein apna score likho!',
    },
    options: [
      {
        title: '4 saal ka seedha Bank Loan',
        badge: '12% byaaj • ₹0 chhupa charge',
        tagline: 'EMI bhi sabse kam aur total kharch bhi sabse kam',
        displayPaymentLabel: 'har mahine (4 saal)',
        finePrint: ['12% yearly byaaj', '₹0 processing fee', 'Koi zabardasti ka insurance ya monthly charge nahi'],
        shortsBullets: ['12% yearly byaaj', '₹0 fee • koi insurance nahi'],
        customerReaction: '"₹7,900 mahina aur ek rupaya bhi faltu fee nahi? Dil se shukriya bhai!"',
        bossReaction: '"₹79,207 mein hi chhod diya?! Shaadi Pack chipkate toh ₹2.37 Lakh ki kamai hoti!"',
        outcomeExplanation:
          'Saaf 12% bank loan mein EMI bhi sabse kam hai (₹7,900) aur total kharch bhi Shaadi Pack se ₹1.58 Lakh (₹1,57,683) kam padta hai.',
      },
      {
        title: '4 saal ka Personal Loan',
        badge: '17% byaaj • koi faltu charge nahi',
        tagline: 'Byaaj thoda zyada hai, par koi chhupi fee nahi',
        displayPaymentLabel: 'har mahine (4 saal)',
        finePrint: ['17% yearly byaaj', '48 mahine ki EMIs', '₹0 file fee aur koi insurance nahi'],
        shortsBullets: ['17% yearly byaaj', '₹0 fee • 4 saal'],
        customerReaction: '"₹8,657 mahina theek hai, shaadi ke kaam aaram se nipat jayenge."',
        bossReaction: '"₹1,15,513 theek hai — par 5 saal wale Shaadi Pack mein isse double se bhi zyada milte!"',
        outcomeExplanation:
          'Offer C ki EMI (₹8,398) Offer B (₹8,657) se kam dikhti hai, phir bhi Offer C mein customer ki jeb se ₹1.21 Lakh (₹1,21,377) zyada nikalte hain.',
      },
      {
        title: 'Special Shaadi Pack (5 saal)',
        badge: '20% byaaj + fee + insurance + monthly charge',
        tagline: 'EMI kam dikhti hai, par andar 4 extra charges jude hain',
        displayPaymentLabel: 'har mahine (extra charge samet)',
        finePrint: [
          'Poore 60 mahino (5 saal) tak 20% byaaj',
          '6% file fee (₹18,000) + ₹15,000 zabardasti ka insurance',
          'Har mahine ₹450 ka "safety charge" (₹27,000 alag se)',
        ],
        shortsBullets: ['5 saal @ 20% + ₹18,000 fee', '₹15,000 insurance + ₹450/mo'],
        customerReaction: '"Are ₹8,398 mahina toh Offer B se bhi kam hai! Lao fatafat sign kar deta hoon!"',
        bossReaction: '"Kamaal kar diya! ₹3 Lakh ke loan par ₹2,36,890 ki seedhi kamai — kam EMI dikha kar sabse bada shikaar!"',
        outcomeExplanation:
          '5 saal ka lamba time + 20% byaaj (₹1.77 Lakh) + ₹18,000 fee + ₹15,000 insurance + ₹27,000 monthly charge = ₹2,36,890 extra gaye, jabki EMI Offer B se kam dikh rahi thi.',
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
  subtitle: '10 Aam Indian Loan ke Jaal — Khel-Khel Mein Samjho Asli Hisaab',
  shopName: 'Jhatpat Finance',
  bossName: 'Boss Tiwari',
  introTagline:
    'Jhatpat Finance ke counter par baitho, 10 customers ko sabse zyada kamai wala loan pass karo, aur har deal ke baad dekho ki saste dikhne wale loan mein paisa kahan kat-ta hai.',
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
