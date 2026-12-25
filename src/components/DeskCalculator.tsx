import React, { useCallback, useEffect, useState } from 'react'
import { X, Delete } from 'lucide-react'
import type { LangCode } from '../types/game'
import { sound } from '../engine/sound'

interface DeskCalculatorProps {
  lang: LangCode
  onClose: () => void
}

/**
 * CSP-safe arithmetic evaluator (supports +, -, *, / with standard operator precedence).
 * Zero eval() or new Function() usage.
 */
function safeEvaluate(raw: string): number {
  const tokens = raw.match(/(\d+\.?\d*|[+\-*/])/g)
  if (!tokens || tokens.length === 0) return NaN

  // Pass 1: handle * and /
  const stack: (number | string)[] = []
  let i = 0
  while (i < tokens.length) {
    const tok = tokens[i]
    if (tok === '*' || tok === '/') {
      const prev = stack.pop()
      const next = Number(tokens[i + 1])
      if (typeof prev !== 'number' || !Number.isFinite(next)) return NaN
      if (tok === '/' && next === 0) return NaN
      stack.push(tok === '*' ? prev * next : prev / next)
      i += 2
    } else if (tok === '+' || tok === '-') {
      stack.push(tok)
      i += 1
    } else {
      stack.push(Number(tok))
      i += 1
    }
  }

  // Pass 2: handle + and -
  let result = typeof stack[0] === 'number' ? stack[0] : NaN
  for (let j = 1; j < stack.length; j += 2) {
    const op = stack[j]
    const rhs = stack[j + 1]
    if (typeof rhs !== 'number') return NaN
    if (op === '+') result += rhs
    else if (op === '-') result -= rhs
  }
  return result
}

export const DeskCalculator: React.FC<DeskCalculatorProps> = ({ lang, onClose }) => {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')

  const handlePress = useCallback(
    (val: string) => {
      sound.playClick()
      if (val === 'C') {
        setDisplay('0')
        setExpression('')
        return
      }
      if (val === 'BS') {
        setDisplay((prev) => (prev.length > 1 && prev !== 'ERR' ? prev.slice(0, -1) : '0'))
        return
      }
      if (val === '=') {
        const result = safeEvaluate(expression + display)
        if (Number.isFinite(result)) {
          const formatted = Number(result.toFixed(2)).toString()
          setDisplay(formatted)
          setExpression('')
        } else {
          setDisplay('ERR')
          setExpression('')
        }
        return
      }
      if (['+', '-', '*', '/'].includes(val)) {
        if (display === 'ERR') return
        setExpression((prev) => prev + display + val)
        setDisplay('0')
        return
      }
      if (val === '.') {
        setDisplay((prev) => {
          if (prev === 'ERR') return '0.'
          if (prev.includes('.')) return prev
          return prev + '.'
        })
        return
      }
      setDisplay((prev) => (prev === '0' || prev === 'ERR' ? val : prev + val))
    },
    [display, expression]
  )

  // Keyboard support for desktop users
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (/^[0-9]$/.test(e.key) || ['+', '-', '*', '/', '.'].includes(e.key)) {
        e.preventDefault()
        handlePress(e.key)
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault()
        handlePress('=')
      } else if (e.key === 'Backspace') {
        e.preventDefault()
        handlePress('BS')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handlePress, onClose])

  const brand =
    lang === 'hi'
      ? 'झटपट कैलकुलेटर'
      : lang === 'hinglish'
        ? 'JHATPAT CALC 3000'
        : 'LOAN-CALC 3000'
  const note =
    lang === 'hi'
      ? 'बॉस की सलाह: पहले नज़र से जाल पहचानो—असली खिलाड़ी को हर बार कैलकुलेटर नहीं लगता!'
      : lang === 'hinglish'
        ? 'Boss tip: Pehle nazar se trap pehchano—asli khiladi ko har baar calculator nahi lagta!'
        : 'Boss tip: Try eyeballing the trap first—real sharks don’t always need a calculator!'

  const keys = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
  ]

  return (
    <div className="calc-drawer" role="dialog" aria-label={brand}>
      <div className="calc-header">
        <span className="calc-brand">{brand}</span>
        <button
          type="button"
          className="icon-btn-sm"
          onClick={onClose}
          aria-label="Close calculator"
        >
          <X size={16} />
        </button>
      </div>
      <div className="calc-note">{note}</div>
      <div className="calc-screen">
        <div className="calc-expr">{expression || '\u00A0'}</div>
        <div className="calc-val">{display}</div>
      </div>
      <div className="calc-top-row">
        <button type="button" className="calc-key calc-clear" onClick={() => handlePress('C')}>
          AC
        </button>
        <button
          type="button"
          className="calc-key calc-back"
          onClick={() => handlePress('BS')}
          aria-label="Backspace"
        >
          <Delete size={15} />
        </button>
      </div>
      <div className="calc-grid">
        {keys.flat().map((k) => (
          <button
            key={k}
            type="button"
            className={`calc-key ${['+', '-', '*', '/'].includes(k) ? 'calc-op' : ''} ${
              k === '=' ? 'calc-eq' : ''
            }`}
            onClick={() => handlePress(k)}
          >
            {k === '*' ? '×' : k === '/' ? '÷' : k}
          </button>
        ))}
      </div>
    </div>
  )
}
