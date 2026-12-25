import React, { useState } from 'react'
import {
  AlertTriangle,
  Check,
  Film,
  Home,
  Mail,
  MessageCircle,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
  Trophy,
} from 'lucide-react'
import type { GamePack, LangCode, RoundDecision } from '../types/game'
import { formatMoney, getPackLang } from '../engine/loanMath'

interface BossEmailReportProps {
  pack: GamePack
  decisions: RoundDecision[]
  reputation: number
  onRestart: () => void
  onGoHome: () => void
  onOpenShorts: () => void
}

/**
 * Ranks are based on Trap Accuracy % (optimalHits / total rounds) so one large-ticket
 * episode (like the ₹40L Home Loan) cannot skew a 4/10 player into the top rank.
 */
function getRankInfo(
  trapAccuracyPct: number,
  lang: LangCode
): {
  title: string
  emoji: string
  subject: string
  bossVerdict: string
} {
  if (lang === 'hi') {
    if (trapAccuracyPct >= 90) {
      return {
        title: 'पक्के बही-खाता उस्ताद',
        emoji: '📒',
        subject: 'प्रमोशन पक्का! झटपट फाइनेंस में तुमने रिकॉर्ड जाल पकड़े!',
        bossVerdict:
          'गज़ब कर दिया! तुमने Flat Rate, No-Cost EMI, Minimum Due और छुपे चार्जेज़ का लगभग हर जाल पकड़ लिया। अब असल ज़िंदगी में खुद और परिवार को इन सभी जालों से बचाना!',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'तेज़-तर्रार लोन अफसर',
        emoji: '💼',
        subject: 'बढ़िया ड्यूटी! ज़्यादातर बड़े जाल सही पहचाने।',
        bossVerdict:
          'काफ़ी बढ़िया प्रदर्शन रहा! तुमने ज़्यादातर बड़े जाल पहचान लिए, बस 1-2 जगह पर ग्राहकों पर रहम खा गए। नीचे पूरा कच्चा चिट्ठा देखो।',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'जूनियर काउंटर क्लर्क',
        emoji: '📋',
        subject: 'ड्यूटी रिव्यू: कई बड़े मुनाफ़े हाथ से निकल गए!',
        bossVerdict:
          'आधे लोन अफसर, आधे समाज सेवक! कुछ चमकते हुए कम % ऑफर ने तुम्हें भी चकमा दे दिया। नीचे बही-खाता देखकर सारे जाल समझ लो।',
      }
    }
    return {
      title: 'ईमानदार इंसान (झटपट से बर्खास्त!)',
      emoji: '😇',
      subject: 'अर्जेंट: तुमने सबको ईमानदार और सस्ते लोन दे दिए?!',
      bossVerdict:
        'तुमने ग्राहकों का भला कर दिया और झटपट फाइनेंस का दिवाला निकाल दिया! यानी असल ज़िंदगी में तुम बहुत नेक इंसान हो। नीचे दिए 10 बचाव मंत्र ज़रूर पढ़ना!',
    }
  }

  if (lang === 'hinglish') {
    if (trapAccuracyPct >= 90) {
      return {
        title: 'Pakke Bahi-Khaata Ustaad',
        emoji: '📒',
        subject: 'PROMOTION PAKKA! Tumne lagbhag har loan trap pakad liya!',
        bossVerdict:
          'Gazab kar diya! Tumne Flat Rate, No-Cost EMI, Minimum Due aur hidden charges ka har jaal pehchan liya. Ab real life mein khud aur family ko in sabse bachana!',
      }
    }
    if (trapAccuracyPct >= 70) {
      return {
        title: 'Tez-Tarrar Loan Officer',
        emoji: '💼',
        subject: 'Badhiya Duty! Zyadatar bade traps sahi pehchane.',
        bossVerdict:
          'Kaafi accha performance raha! Bas 1-2 jagah customers pe reham kha gaye. Neeche pura Kachcha Chittha dekho.',
      }
    }
    if (trapAccuracyPct >= 40) {
      return {
        title: 'Junior Counter Clerk',
        emoji: '📋',
        subject: 'Duty Review: Kayi bade munafe haath se nikal gaye!',
        bossVerdict:
          'Aadhe loan officer, aadhe samaj sevak! Kuch low-% headline rates ne tumhe bhi chakma de diya. Neeche pura hisaab dekho.',
      }
    }
    return {
      title: 'Imaandar Insaan (Jhatpat Se Fired!)',
      emoji: '😇',
      subject: 'URGENT: Tumne sabko saste aur imaandar loan de diye?!',
      bossVerdict:
        'Tumne customers ka bhala kar diya aur Jhatpat Finance ka diwala nikal diya! Real life mein tum nek insaan ho—neeche 10 Bachav Mantra zaroor padhna!',
    }
  }

  if (trapAccuracyPct >= 90) {
    return {
      title: 'Grandmaster of Fine Print',
      emoji: '🦈',
      subject: 'PROMOTION! You spotted nearly every predatory trap.',
      bossVerdict:
        "I have tears in my eyes, kid. You nailed almost every single predatory lending trick—long terms, rollovers, teasers, and junk fees. Now NEVER fall for these when YOU'RE the borrower!",
    }
  }
  if (trapAccuracyPct >= 70) {
    return {
      title: 'Senior Shark',
      emoji: '💼',
      subject: 'Solid Shift! You caught most of the big profit traps.',
      bossVerdict:
        'Great hustle behind the glass! You spotted most of the big profit engines—review the ledger below to see the few traps you missed.',
    }
  }
  if (trapAccuracyPct >= 40) {
    return {
      title: 'Junior Loan Officer',
      emoji: '📋',
      subject: 'Shift Review: You left several big traps on the desk!',
      bossVerdict:
        'Half shark, half saint! You fell for a few flashy headline rates when longer terms, hidden fees, or rollovers were far more lucrative.',
    }
  }
  return {
    title: 'Soft-Hearted Intern',
    emoji: '😇',
    subject: 'URGENT: Are you secretly working for a credit union?!',
    bossVerdict:
      "You actually gave people FAIR, affordable loans?! You're fired from our shop—which honestly means you're a great human being. Review the survival guide below!",
  }
}

export const BossEmailReport: React.FC<BossEmailReportProps> = ({
  pack,
  decisions,
  reputation,
  onRestart,
  onGoHome,
  onOpenShorts,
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

  const shareUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''
  const shareText = isHindi
    ? `📒 ${pack.brandName} × ${pack.shopName}\nमैंने ${decisions.length} में से ${optimalHits} भारतीय लोन जाल सही पकड़े (${trapAccuracyPct}%)!\nरैंक: ${rank.emoji} ${rank.title}\nक्या आप No-Cost EMI और Flat Rate का जाल पहचान सकते हैं? यहाँ खेलो: ${shareUrl}`
    : isHinglish
      ? `📒 ${pack.brandName} × ${pack.shopName}\nMaine ${decisions.length} mein se ${optimalHits} Indian loan traps sahi pakde (${trapAccuracyPct}%)!\nRank: ${rank.emoji} ${rank.title}\nKya aap No-Cost EMI aur Flat Rate ka jaal pehchan sakte hain? Khelo: ${shareUrl}`
      : `📒 ${pack.brandName} × ${pack.shopName}\nI spotted ${optimalHits}/${decisions.length} predatory loan traps (${trapAccuracyPct}%)!\nRank: ${rank.emoji} ${rank.title}\nPlay here: ${shareUrl}`

  const handleShareScore = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback for non-HTTPS or restricted WebViews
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
      <div className="email-window">
        {/* Email client header */}
        <div className="email-topbar">
          <div className="email-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="email-window-title">
            <Mail size={15} /> {pack.ui?.reportTopbarTitle ?? 'SHIFT CLOCK-OUT REPORT'}
          </div>
          <div className="email-actions-top">
            <button type="button" className="btn-whatsapp-sm" onClick={handleWhatsAppShare}>
              <MessageCircle size={14} /> WhatsApp
            </button>
            <button type="button" className="btn-secondary-sm" onClick={handleShareScore}>
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied
                ? isHindi
                  ? 'कॉपी हुआ!'
                  : 'Copied!'
                : isHindi
                  ? 'स्कोर कॉपी करें'
                  : 'Copy Score'}
            </button>
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => window.print()}
            >
              <Printer size={14} /> {pack.ui?.printBtn ?? 'Print / Save PDF'}
            </button>
          </div>
        </div>

        {/* Email metadata */}
        <div className="email-meta">
          <div className="email-meta-row">
            <span className="meta-label">{isHindi ? 'प्रेषक:' : 'From:'}</span>
            <span>
              <strong>{pack.bossName}</strong> &lt;{pack.bossEmail}&gt;
            </span>
          </div>
          <div className="email-meta-row">
            <span className="meta-label">{isHindi ? 'विषय:' : 'Subject:'}</span>
            <strong className="email-subject">{rank.subject}</strong>
          </div>
        </div>

        {/* Big KPI Scoreboard */}
        <div className="report-kpis">
          <div className="kpi-card kpi-profit">
            <div className="kpi-label">
              {isHindi ? 'जाल पकड़ने का स्कोर' : isHinglish ? 'TRAP ACCURACY SCORE' : 'TRAP ACCURACY'}
            </div>
            <div className="kpi-big">
              {optimalHits} / {decisions.length} ({trapAccuracyPct}%)
            </div>
            <div className="kpi-sub">
              {isHindi
                ? `कुल मुनाफ़ा: ${formatMoney(totalProfit, pack.currency)} (अधिकतम ${formatMoney(maxPossibleProfit, pack.currency)})`
                : `Total Profit: ${formatMoney(totalProfit, pack.currency)} / ${formatMoney(maxPossibleProfit, pack.currency)}`}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">
              {isHindi ? 'तुम्हारी रैंक' : isHinglish ? 'TUMHARI RANK' : 'SHARK RANK'}
            </div>
            <div className="kpi-rank">
              <span className="kpi-emoji">{rank.emoji}</span>
              <span>{rank.title}</span>
            </div>
            <div className="kpi-sub">
              <Trophy size={13} />{' '}
              {isHindi
                ? `${decisions.length} में से ${optimalHits} केस में सबसे बड़ा जाल पकड़ा`
                : isHinglish
                  ? `${optimalHits} / ${decisions.length} sabse bade traps pakde`
                  : `${optimalHits} / ${decisions.length} max-profit traps picked`}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">{pack.ui?.reputationLabel ?? 'SHOP REPUTATION'}</div>
            <div className="kpi-stars" aria-label={`${reputation} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={20}
                  fill={s <= reputation ? '#F5B700' : 'none'}
                  color={s <= reputation ? '#F5B700' : '#94A3B8'}
                />
              ))}
            </div>
            <div className="kpi-sub">
              {isHindi
                ? `कुल कर्ज़ बाँटा: ${formatMoney(totalBorrowed, pack.currency)}`
                : isHinglish
                  ? `Total Karz Baanta: ${formatMoney(totalBorrowed, pack.currency)}`
                  : `Lent ${formatMoney(totalBorrowed, pack.currency)} across ${decisions.length} borrowers`}
            </div>
          </div>
        </div>

        {/* Boss note */}
        <div className="boss-verdict-box">
          <div className="boss-verdict-tag">
            {pack.bossName} — {pack.ui?.reportBrandStamp ?? 'FINAL VERDICT'}
          </div>
          <p>{rank.bossVerdict}</p>
        </div>

        {/* Full Customer Breakdown Table */}
        <div className="report-section">
          <h2 className="report-section-title">
            <AlertTriangle size={18} />{' '}
            {pack.ui?.ledgerHeading ?? 'Shift Ledger: How Much Extra Borrowers Paid'}
          </h2>
          <div className="mobile-swipe-hint">
            {isHindi
              ? '← पूरा मुनाफ़ा देखने के लिए तालिका स्वाइप करें →'
              : '← Swipe table left/right to see full profit columns →'}
          </div>
          <div className="ledger-table-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{isHindi ? 'ग्राहक और लोन' : 'Customer & Loan'}</th>
                  <th>{isHindi ? 'जाल का प्रकार' : 'Trap Concept'}</th>
                  <th>{isHindi ? 'तुम्हारा ऑफर' : 'Your Deal'}</th>
                  <th>{isHindi ? 'मुनाफ़ा' : 'Profit Made'}</th>
                  <th>{isHindi ? 'अधिकतम मुनाफ़ा' : 'Max Profit'}</th>
                </tr>
              </thead>
              <tbody>
                {decisions.map((d) => (
                  <tr key={d.scenarioId} className={d.hitMaxProfit ? 'row-hit' : 'row-miss'}>
                    <td>{d.roundNumber}</td>
                    <td>
                      <strong>{d.customerName}</strong>
                      <div className="td-sub">
                        {d.needTitle} ({formatMoney(d.amountNeeded, pack.currency)})
                      </div>
                    </td>
                    <td>
                      <span className="concept-chip">{d.conceptTag}</span>
                    </td>
                    <td>
                      {d.chosenOptionCode}: {d.chosenOptionTitle}
                    </td>
                    <td className="mono-cell">
                      <strong>{formatMoney(d.chosenProfit, pack.currency)}</strong>
                    </td>
                    <td className="mono-cell">
                      {d.hitMaxProfit ? (
                        <span className="badge-hit">{isHindi ? 'सर्वश्रेष्ठ ✓' : 'MAX ✓'}</span>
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
            <ShieldCheck size={18} />{' '}
            {pack.ui?.survivalHeading ?? 'Flip the Script: Your Real-World Borrower Survival Guide'}
          </h2>
          <p className="survival-intro">
            {pack.ui?.survivalIntro ??
              'You just played the lender’s game. Now protect your own wallet in real life with these rules:'}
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
            <RotateCcw size={18} /> {pack.ui?.playAgainBtn ?? 'Clock Back In (Play Again)'}
          </button>
          <button type="button" className="btn-outline-lg" onClick={onGoHome}>
            <Home size={18} /> {isHindi ? 'होम स्क्रीन' : 'Home'}
          </button>
          <button type="button" className="btn-outline-lg" onClick={onOpenShorts}>
            <Film size={18} /> {isHindi ? '9:16 Shorts स्टूडियो' : '9:16 Shorts Studio'}
          </button>
        </div>
      </div>
    </div>
  )
}
