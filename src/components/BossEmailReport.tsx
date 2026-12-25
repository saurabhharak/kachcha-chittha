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
        title: 'पक्के बही-खाता उस्ताद',
        subject: 'ड्यूटी समीक्षा: आपने लगभग हर लोन जाल सही पहचाना',
        bossVerdict:
          'आपने Flat Rate, No-Cost EMI, Minimum Due और छुपे चार्जेज़ का लगभग हर जाल पकड़ लिया। अब असल ज़िंदगी में खुद और परिवार को इन सभी जालों से बचाएँ।',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'तेज़-तर्रार लोन अफसर',
        subject: 'ड्यूटी समीक्षा: ज़्यादातर बड़े जाल सही पहचाने',
        bossVerdict:
          'काफ़ी मजबूत प्रदर्शन रहा। आपने ज़्यादातर बड़े जाल पहचान लिए, बस एक-दो केस में ग्राहकों के पक्ष में फैसला गया। नीचे पूरा बही-खाता देखें।',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'जूनियर काउंटर क्लर्क',
        subject: 'ड्यूटी समीक्षा: कई बड़े मुनाफ़े हाथ से निकल गए',
        bossVerdict:
          'कुछ चमकते हुए कम % ऑफर ने आपको भी चकमा दे दिया। नीचे पूरा बही-खाता देखकर हर केस का असली अंतर समझ लें।',
      }
    }
    return {
      title: 'ईमानदार ग्राहक-मित्र',
      subject: 'ड्यूटी समीक्षा: आपने ग्राहकों को सबसे सस्ते लोन दे दिए',
      bossVerdict:
        'आपने ग्राहकों का भला किया और झटपट फाइनेंस का मुनाफ़ा कम कर दिया। असल ज़िंदगी के लिए नीचे दिए 10 बचाव नियम ज़रूर पढ़ें।',
    }
  }

  if (lang === 'hinglish') {
    if (trapAccuracyPct >= 90) {
      return {
        title: 'Pakke Bahi-Khaata Ustaad',
        subject: 'Duty review: Aapne lagbhag har loan trap sahi pehchana',
        bossVerdict:
          'Aapne Flat Rate, No-Cost EMI, Minimum Due aur hidden charges ka har jaal pakad liya. Ab real life mein khud aur family ko in sabse bachayein.',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'Tez-Tarrar Loan Officer',
        subject: 'Duty review: Zyadatar bade traps sahi pehchane',
        bossVerdict:
          'Kaafi accha performance raha. Bas 1-2 jagah customers ke favour mein faisla gaya. Neeche pura bahi-khaata dekhein.',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'Junior Counter Clerk',
        subject: 'Duty review: Kayi bade munafe haath se nikal gaye',
        bossVerdict:
          'Kuch low-% headline rates ne aapko bhi chakma de diya. Neeche pura hisaab dekhkar har trap samajh lein.',
      }
    }
    return {
      title: 'Imaandar Grahak-Mitra',
      subject: 'Duty review: Aapne customers ko sabse saste loan de diye',
      bossVerdict:
        'Aapne customers ka bhala kiya aur Jhatpat Finance ka munafa kam kar diya. Real life ke liye neeche 10 bachav niyam zaroor padhein.',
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
    ? `${pack.brandName} × ${pack.shopName}\nमैंने ${decisions.length} में से ${optimalHits} भारतीय लोन जाल सही पहचाने (${trapAccuracyPct}%)।\nरैंक: ${rank.title}\nआप भी खेलकर देखें: ${shareUrl}`
    : isHinglish
      ? `${pack.brandName} × ${pack.shopName}\nMaine ${decisions.length} mein se ${optimalHits} Indian loan traps sahi pakde (${trapAccuracyPct}%).\nRank: ${rank.title}\nAap bhi khelkar dekhein: ${shareUrl}`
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
            <span className="meta-label">{isHindi ? 'प्रेषक' : 'From'}</span>
            <span>
              <strong>{pack.bossName}</strong> · {pack.bossEmail}
            </span>
          </div>
          <div className="email-meta-row">
            <span className="meta-label">{isHindi ? 'विषय' : 'Subject'}</span>
            <strong className="email-subject">{rank.subject}</strong>
          </div>
        </div>

        {/* Stat Row: Pure Numbers & Clean Hierarchy */}
        <div className="report-kpis">
          <div className="kpi-card kpi-primary">
            <div className="kpi-label">
              {isHindi ? 'सही जाल पहचाने' : isHinglish ? 'Traps identified' : 'Traps identified'}
            </div>
            <div className="kpi-big">
              {optimalHits} / {decisions.length}
            </div>
            <div className="kpi-sub">
              {trapAccuracyPct}% ·{' '}
              {isHindi
                ? `कुल मुनाफ़ा ${formatMoney(totalProfit, pack.currency)} / ${formatMoney(maxPossibleProfit, pack.currency)}`
                : `Profit ${formatMoney(totalProfit, pack.currency)} / ${formatMoney(maxPossibleProfit, pack.currency)}`}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">
              {isHindi ? 'रैंक' : isHinglish ? 'Rank' : 'Rank'}
            </div>
            <div className="kpi-rank">
              <Award size={18} strokeWidth={1.5} />
              <span>{rank.title}</span>
            </div>
            <div className="kpi-sub">
              {isHindi
                ? `${decisions.length} में से ${optimalHits} केस में सबसे ज़्यादा मुनाफ़ा चुना`
                : isHinglish
                  ? `${decisions.length} mein se ${optimalHits} cases mein max munafa chuna`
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
                ? `कुल कर्ज़ बाँटा: ${formatMoney(totalBorrowed, pack.currency)}`
                : isHinglish
                  ? `Total karz baanta: ${formatMoney(totalBorrowed, pack.currency)}`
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
              ? 'पूरा मुनाफ़ा देखने के लिए तालिका बाएँ-दाएँ स्वाइप करें'
              : 'Swipe table horizontally to see full profit columns'}
          </div>
          <div className="ledger-table-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{isHindi ? 'ग्राहक और लोन' : 'Customer & loan'}</th>
                  <th>{isHindi ? 'जाल का प्रकार' : 'Trap concept'}</th>
                  <th>{isHindi ? 'आपका ऑफर' : 'Your deal'}</th>
                  <th className="num-col">{isHindi ? 'मुनाफ़ा' : 'Profit'}</th>
                  <th className="num-col">{isHindi ? 'अधिकतम मुनाफ़ा' : 'Max profit'}</th>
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
