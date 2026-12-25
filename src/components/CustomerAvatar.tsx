import React from 'react'
import type { AvatarAppearance } from '../types/game'

interface CustomerAvatarProps {
  appearance: AvatarAppearance
  mood: 'hopeful' | 'happy' | 'shocked' | 'suspicious'
  size?: number
}

export const CustomerAvatar: React.FC<CustomerAvatarProps> = ({
  appearance,
  mood,
  size = 132,
}) => {
  const { skinTone, hairColor, hairStyle, shirtColor, accentColor, glasses, facialHair, bindi } =
    appearance

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="customer-avatar-svg"
    >
      {/* Background ledger paper frame circle */}
      <circle cx="70" cy="70" r="65" fill="#FDFBF7" stroke="#1F1B16" strokeWidth="2.5" />
      <circle cx="70" cy="70" r="59" fill={accentColor} fillOpacity="0.10" />

      {/* Hair back layer for longer styles */}
      {hairStyle === 'bob' && (
        <path
          d="M32 62 C32 30 108 30 108 62 L110 92 C110 96 102 98 96 96 L44 96 C38 98 30 96 30 92 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'wave' && (
        <path
          d="M30 65 C28 28 112 28 110 65 L114 102 C106 106 96 104 94 98 L46 98 C44 104 34 106 26 102 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'curly' && (
        <g fill={hairColor} stroke="#1A1A2E" strokeWidth="3">
          <circle cx="38" cy="54" r="14" />
          <circle cx="102" cy="54" r="14" />
          <circle cx="36" cy="74" r="12" />
          <circle cx="104" cy="74" r="12" />
          <circle cx="50" cy="36" r="15" />
          <circle cx="70" cy="31" r="16" />
          <circle cx="90" cy="36" r="15" />
        </g>
      )}
      {hairStyle === 'bun' && (
        <circle cx="70" cy="24" r="14" fill={hairColor} stroke="#1A1A2E" strokeWidth="3" />
      )}

      {/* Shoulders & Shirt */}
      <path
        d="M24 132 C26 104 45 96 70 96 C95 96 114 104 116 132 Z"
        fill={shirtColor}
        stroke="#1A1A2E"
        strokeWidth="3.5"
      />
      {/* Shirt collar V */}
      <path d="M58 96 L70 112 L82 96" fill="#FFF8E7" stroke="#1A1A2E" strokeWidth="2.5" />

      {/* Neck */}
      <rect
        x="60"
        y="84"
        width="20"
        height="18"
        rx="6"
        fill={skinTone}
        stroke="#1A1A2E"
        strokeWidth="3"
      />

      {/* Ears */}
      <circle cx="39" cy="67" r="7" fill={skinTone} stroke="#1A1A2E" strokeWidth="3" />
      <circle cx="101" cy="67" r="7" fill={skinTone} stroke="#1A1A2E" strokeWidth="3" />

      {/* Head */}
      <rect
        x="42"
        y="36"
        width="56"
        height="58"
        rx="26"
        fill={skinTone}
        stroke="#1A1A2E"
        strokeWidth="3.5"
      />

      {/* Hair top styles */}
      {hairStyle === 'short' && (
        <path
          d="M41 56 C41 32 99 32 99 56 C94 47 84 44 70 44 C56 44 46 47 41 56 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'silver' && (
        <path
          d="M41 54 C42 33 98 33 99 54 C91 45 80 43 70 44 C60 43 49 45 41 54 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
        />
      )}
      {hairStyle === 'spiky' && (
        <path
          d="M41 55 L44 35 L56 41 L64 26 L75 39 L86 28 L94 42 L100 54 C90 45 50 45 41 55 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {hairStyle === 'cap' && (
        <g>
          <path
            d="M40 52 C40 30 100 30 100 52 Z"
            fill={accentColor}
            stroke="#1A1A2E"
            strokeWidth="3"
          />
          <path
            d="M36 52 Q70 46 108 54 L104 59 Q70 52 36 56 Z"
            fill="#1A1A2E"
          />
        </g>
      )}
      {(hairStyle === 'bob' || hairStyle === 'bun' || hairStyle === 'wave') && (
        <path
          d="M41 55 C44 35 96 35 99 55 C88 46 58 45 41 55 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="3"
        />
      )}

      {/* Eyebrows */}
      {mood === 'suspicious' ? (
        <>
          <path d="M51 56 L63 59" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" />
          <path d="M89 56 L77 59" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === 'shocked' ? (
        <>
          <path d="M51 54 Q57 50 63 54" stroke="#1A1A2E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M77 54 Q83 50 89 54" stroke="#1A1A2E" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M52 56 Q57 53 63 56" stroke="#1A1A2E" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M77 56 Q83 53 88 56" stroke="#1A1A2E" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <path d="M53 65 Q57 60 62 65" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M78 65 Q83 60 87 65" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="57" cy="64" r={mood === 'shocked' ? 4.5 : 3.5} fill="#1A1A2E" />
          <circle cx="83" cy="64" r={mood === 'shocked' ? 4.5 : 3.5} fill="#1A1A2E" />
          <circle cx="58.2" cy="62.8" r="1.2" fill="#FFFFFF" />
          <circle cx="84.2" cy="62.8" r="1.2" fill="#FFFFFF" />
        </>
      )}

      {/* Glasses */}
      {glasses && (
        <g stroke="#1A1A2E" strokeWidth="2.5" fill="none">
          <rect x="47" y="57" width="20" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.25" />
          <rect x="73" y="57" width="20" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.25" />
          <line x1="67" y1="64" x2="73" y2="64" />
        </g>
      )}

      {/* Bindi */}
      {bindi && <circle cx="70" cy="56" r="2.7" fill="#DC2626" />}

      {/* Facial Hair */}
      {facialHair === 'beard' && (
        <path
          d="M44 74 C44 92 58 97 70 97 C82 97 96 92 96 74 C91 81 82 83 70 83 C58 83 49 81 44 74 Z"
          fill={hairColor}
          fillOpacity="0.88"
          stroke="#1A1A2E"
          strokeWidth="2.5"
        />
      )}
      {facialHair === 'mustache' && (
        <path
          d="M58 76 Q64 72 70 75 Q76 72 82 76 Q76 79 70 77 Q64 79 58 76 Z"
          fill={hairColor}
          stroke="#1A1A2E"
          strokeWidth="1.5"
        />
      )}

      {/* Mouth */}
      {mood === 'happy' && (
        <path
          d="M59 78 Q70 88 81 78 Z"
          fill="#FFFFFF"
          stroke="#1A1A2E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}
      {mood === 'hopeful' && (
        <path
          d="M61 79 Q70 85 79 79"
          stroke="#1A1A2E"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {mood === 'shocked' && (
        <ellipse cx="70" cy="81" rx="6" ry="7" fill="#1A1A2E" />
      )}
      {mood === 'suspicious' && (
        <path
          d="M61 81 L79 79"
          stroke="#1A1A2E"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}
