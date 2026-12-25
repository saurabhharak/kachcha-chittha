import React, { useState } from 'react'
import {
  Award,
  BookOpen,
  Check,
  Home,
  MessageCircle,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
} from 'lucide-react'
import type { GamePack, LangCode, RoundDecision } from '../types/game'
import { formatMoney, getPackLang } from '../engine/loanMath'

interface BossEmailReportProps {
  pack: GamePack
  decisions: RoundDecision[]
  reputation: number
  onRestart: () => void
  onGoHome: () => void
}

function getRankInfo(
  trapAccuracyPct: number,
  lang: LangCode
): {
  title: string
  subject: string
  bossVerdict: string
} {
  if (lang === 'hi') {
    if (trapAccuracyPct >= 90) {
      return {
        title: 'पक्के हिसाब-किताब उस्ताद',
        subject: 'आज का हिसाब: आपने लगभग हर लोन का जाल पकड़ लिया',
        bossVerdict:
          'कमाल कर दिया! आपने Flat Rate, No-Cost EMI, Minimum Due और छुपे चार्जेज़ का लगभग हर जाल सही पहचाना। अब असल ज़िंदगी में खुद को और घरवालों को भी इन जालों से बचाना।',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'समझदार लोन अफसर',
        subject: 'आज का हिसाब: ज़्यादातर बड़े जाल सही पहचाने',
        bossVerdict:
          'काफ़ी बढ़िया खेले! आपने ज़्यादातर बड़े जाल पकड़ लिए, बस 1-2 जगह ग्राहक को सस्ता लोन दे दिया। नीचे पूरा हिसाब देखें।',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'नए काउंटर क्लर्क',
        subject: 'आज का हिसाब: कई बड़ी कमाई वाले ऑफर छूट गए',
        bossVerdict:
          'दिखने में सस्ते लगने वाले कुछ ऑफर्स ने आपको भी चकमा दे दिया। नीचे पूरा हिसाब देखकर समझ लें कि असली खेल कहाँ था।',
      }
    }
    return {
      title: 'ग्राहकों के सच्चे दोस्त',
      subject: 'आज का हिसाब: आपने ग्राहकों को सबसे सस्ते लोन दे दिए',
      bossVerdict:
        'आपने ग्राहकों का पैसा बचाया और झटपट फाइनेंस की कमाई कम कर दी। असल ज़िंदगी में खुद को ठगी से बचाने के लिए नीचे दिए 10 आसान तरीके ज़रूर पढ़ें।',
    }
  }

  if (lang === 'hinglish') {
    if (trapAccuracyPct >= 90) {
      return {
        title: 'Pakke Hisaab-Kitaab Ustaad',
        subject: 'Aaj ka hisaab: Aapne lagbhag har loan trap pakad liya',
        bossVerdict:
          'Kamaal kar diya! Aapne Flat Rate, No-Cost EMI, Minimum Due aur chhupe charges ka har jaal pehchan liya. Ab real life mein khud ko aur gharwalon ko bhi inse bachana.',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'Samajhdaar Loan Officer',
        subject: 'Aaj ka hisaab: Zyadatar bade traps sahi pakde',
        bossVerdict:
          'Kaafi badhiya khele! Bas 1-2 jagah customers ko sasta loan de diya. Neeche pura hisaab dekho.',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'Naye Counter Clerk',
        subject: 'Aaj ka hisaab: Kayi badi kamai wale offers chhoot gaye',
        bossVerdict:
          'Dikhne mein saste lagne wale kuch offers ne aapko bhi chakma de diya. Neeche pura hisaab dekhkar har trap samajh lo.',
      }
    }
    return {
      title: 'Customers Ke Sacche Dost',
      subject: 'Aaj ka hisaab: Aapne customers ko sabse saste loan de diye',
      bossVerdict:
        'Aapne customers ka paisa bachaya aur Jhatpat Finance ki kamai kam kar di. Real life ke liye neeche diye 10 aasaan tarike zaroor padho.',
    }
  }

  if (trapAccuracyPct >= 90) {
    return {
      title: 'Ledger Master',
      subject: 'Shift review: Nearly every lending trap identified',
      bossVerdict:
        'You spotted almost every lending trap — long tenures, hidden fees, rollovers, and teasers. Use that same lens whenever you borrow.',
    }
  }
  if (trapAccuracyPct >= 70) {
    return {
      title: 'Senior Loan Officer',
      subject: 'Shift review: Most major traps identified',
      bossVerdict:
        'Strong shift overall. Review the ledger below to see the few cases where a more expensive structure slipped by.',
    }
  }
  if (trapAccuracyPct >= 40) {
    return {
      title: 'Junior Loan Officer',
      subject: 'Shift review: Several traps left on the desk',
      bossVerdict:
        'A few low headline rates caught you off guard. Check the case-by-case ledger below to spot each pattern.',
    }
  }
  return {
    title: 'Borrower Advocate',
    subject: 'Shift review: You gave borrowers the fairest deals',
    bossVerdict:
      'You protected the borrowers instead of the shop margin. Review the survival rules below to keep that sharp instinct.',
  }
}

export const BossEmailReport: React.FC<BossEmailReportProps> = ({
  pack,
  decisions,
  reputation,
  onRestart,
  onGoHome,
}) => {
  const [copied, setCopied] = useState(false)
  const lang = getPackLang(pack.id)
  const isHindi = lang === 'hi'
  const isHinglish = lang === 'hinglish'

  const totalProfit = decisions.reduce((acc, d) => acc + d.chosenProfit, 0)
  const maxPossibleProfit = decisions.reduce((acc, d) => acc + d.maxProfit, 0)
  const totalBorrowed = decisions.reduce((acc, d) => acc + d.amountNeeded, 0)
  const optimalHits = decisions.filter((d) => d.hitMaxProfit).length
  const trapAccuracyPct =
    decisions.length > 0 ? Math.round((optimalHits / decisions.length) * 100) : 0
  const rank = getRankInfo(trapAccuracyPct, lang)

  const shareUrl =
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''
  const shareText = isHindi
    ? `${pack.brandName} × ${pack.shopName}\nमैंने ${decisions.length} में से ${optimalHits} लोन के जाल सही पकड़े (${trapAccuracyPct}%)।\nलेवल: ${rank.title}\nआप भी खेलकर देखें: ${shareUrl}`
    : isHinglish
      ? `${pack.brandName} × ${pack.shopName}\nMaine ${decisions.length} mein se ${optimalHits} loan traps sahi pakde (${trapAccuracyPct}%).\nLevel: ${rank.title}\nAap bhi khel kar dekho: ${shareUrl}`
      : `${pack.brandName} × ${pack.shopName}\nI identified ${optimalHits}/${decisions.length} loan traps (${trapAccuracyPct}%).\nRank: ${rank.title}\nPlay here: ${shareUrl}`

  const handleShareScore = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = shareText
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
      } finally {
        document.body.removeChild(ta)
      }
    }
  }

  const handleWhatsAppShare = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="report-shell" data-theme={pack.themeVariant}>
      <div className="email-window ledger-accent-left">
        {/* Clean Ledger Report Header (no fake macOS dots) */}
        <div className="email-topbar">
          <div className="email-window-title">
            <BookOpen size={16} strokeWidth={1.5} />
            <span>
              {pack.brandName} · {pack.ui?.reportTopbarTitle ?? 'Shift report'}
            </span>
          </div>
          <div className="email-actions-top">
            <button type="button" className="btn-secondary-sm" onClick={handleWhatsAppShare}>
              <MessageCircle size={16} strokeWidth={1.5} />
              <span>WhatsApp</span>
            </button>
            <button type="button" className="btn-secondary-sm" onClick={handleShareScore}>
              {copied ? <Check size={16} strokeWidth={1.5} /> : <Share2 size={16} strokeWidth={1.5} />}
              <span>
                {copied
                  ? isHindi
                    ? 'कॉपी हुआ'
                    : 'Copied'
                  : isHindi
                    ? 'स्कोर कॉपी करें'
                    : 'Copy score'}
              </span>
            </button>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => window.print()}
            >
              <Printer size={16} strokeWidth={1.5} />
              <span>{pack.ui?.printBtn ?? 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        {/* Memo metadata */}
        <div className="email-meta">
          <div className="email-meta-row">
            <span className="meta-label">{isHindi ? 'भेजने वाला' : isHinglish ? 'From' : 'From'}</span>
            <span>
              <strong>{pack.bossName}</strong> · {pack.bossEmail}
            </span>
          </div>
          <div className="email-meta-row">
            <span className="meta-label">{isHindi ? 'मुद्दा' : isHinglish ? 'Topic' : 'Subject'}</span>
            <strong className="email-subject">{rank.subject}</strong>
          </div>
        </div>

        {/* Stat Row: Pure Numbers & Clean Hierarchy */}
        <div className="report-kpis">
          <div className="kpi-card kpi-primary">
            <div className="kpi-label">
              {isHindi ? 'सही जाल पकड़े' : isHinglish ? 'Sahi traps pakde' : 'Traps identified'}
            </div>
            <div className="kpi-big">
              {optimalHits} / {decisions.length}
            </div>
            <div className="kpi-sub">
              {trapAccuracyPct}% ·{' '}
              {isHindi
                ? `एक्स्ट्रा वसूली ${formatMoney(totalProfit, pack.currency)} / ${formatMoney(maxPossibleProfit, pack.currency)}`
                : `Extra ${formatMoney(totalProfit, pack.currency)} / ${formatMoney(maxPossibleProfit, pack.currency)}`}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">
              {isHindi ? 'आपका लेवल' : isHinglish ? 'Aapka level' : 'Rank'}
            </div>
            <div className="kpi-rank">
              <Award size={18} strokeWidth={1.5} />
              <span>{rank.title}</span>
            </div>
            <div className="kpi-sub">
              {isHindi
                ? `${decisions.length} में से ${optimalHits} बार सबसे ज़्यादा कमाई वाला ऑफर चुना`
                : isHinglish
                  ? `${decisions.length} mein se ${optimalHits} baar sabse zyada kamai wala offer chuna`
                  : `${optimalHits} of ${decisions.length} highest-profit deals chosen`}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">{pack.ui?.reputationLabel ?? 'Shop reputation'}</div>
            <div className="kpi-stars" aria-label={`${reputation} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={16}
                  strokeWidth={1.5}
                  fill={s <= reputation ? 'currentColor' : 'none'}
                  className={s <= reputation ? 'star-filled' : 'star-empty'}
                />
              ))}
            </div>
            <div className="kpi-sub">
              {isHindi
                ? `टोटल लोन दिया: ${formatMoney(totalBorrowed, pack.currency)}`
                : isHinglish
                  ? `Total loan diya: ${formatMoney(totalBorrowed, pack.currency)}`
                  : `Lent ${formatMoney(totalBorrowed, pack.currency)} across ${decisions.length} borrowers`}
            </div>
          </div>
        </div>

        {/* Boss verdict note */}
        <div className="boss-verdict-box">
          <div className="boss-verdict-tag">{pack.bossName}</div>
          <p>{rank.bossVerdict}</p>
        </div>

        {/* Full Customer Breakdown Table */}
        <div className="report-section">
          <h2 className="report-section-title">
            {pack.ui?.ledgerHeading ?? 'Shift ledger'}
          </h2>
          <div className="mobile-swipe-hint">
            {isHindi
              ? 'पूरा हिसाब देखने के लिए टेबल को साइड में खिसकाएँ'
              : 'Pura hisaab dekhne ke liye table ko side mein swipe karo'}
          </div>
          <div className="ledger-table-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{isHindi ? 'ग्राहक और लोन' : 'Customer & loan'}</th>
                  <th>{isHindi ? 'असली जाल' : 'Asli trap'}</th>
                  <th>{isHindi ? 'आपका चुना ऑफर' : 'Aapka offer'}</th>
                  <th className="num-col">{isHindi ? 'एक्स्ट्रा मिले' : 'Extra mile'}</th>
                  <th className="num-col">{isHindi ? 'सबसे ज़्यादा मिलते' : 'Max milte'}</th>
                </tr>
              </thead>
              <tbody>
                {decisions.map((d) => (
                  <tr key={d.scenarioId} className={d.hitMaxProfit ? 'row-hit' : 'row-miss'}>
                    <td className="mono-cell muted-cell">{d.roundNumber}</td>
                    <td>
                      <strong>{d.customerName}</strong>
                      <div className="td-sub">
                        {d.needTitle} · {formatMoney(d.amountNeeded, pack.currency)}
                      </div>
                    </td>
                    <td>
                      <span className="concept-chip">{d.conceptTag}</span>
                    </td>
                    <td>
                      {d.chosenOptionCode}: {d.chosenOptionTitle}
                    </td>
                    <td className="mono-cell num-col">
                      <strong>{formatMoney(d.chosenProfit, pack.currency)}</strong>
                    </td>
                    <td className="mono-cell num-col">
                      {d.hitMaxProfit ? (
                        <span className="badge-hit">
                          <Check size={14} strokeWidth={1.5} />
                          <span>{isHindi ? 'सही' : 'Max'}</span>
                        </span>
                      ) : (
                        <span className="badge-miss">
                          {formatMoney(d.maxProfit, pack.currency)} ({d.maxProfitOptionCode})
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-World Borrower Survival Guide */}
        <div className="report-section survival-guide">
          <h2 className="report-section-title">
            <ShieldCheck size={18} strokeWidth={1.5} />
            <span>{pack.ui?.survivalHeading ?? 'Borrower survival guide'}</span>
          </h2>
          <p className="survival-intro">
            {pack.ui?.survivalIntro ??
              'Protect your own wallet in real life with these rules:'}
          </p>
          <div className="survival-grid">
            {pack.scenarios.map((s) => (
              <div key={s.id} className="survival-card">
                <div className="survival-tag">{s.conceptTag}</div>
                <p>{s.borrowerDefenseTip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="report-footer">
          <button type="button" className="btn-primary-lg" onClick={onRestart}>
            <RotateCcw size={16} strokeWidth={1.5} />
            <span>{pack.ui?.playAgainBtn ?? 'Play again'}</span>
          </button>
          <button type="button" className="btn-outline-lg" onClick={onGoHome}>
            <Home size={16} strokeWidth={1.5} />
            <span>{isHindi ? 'होम स्क्रीन' : 'Home'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
