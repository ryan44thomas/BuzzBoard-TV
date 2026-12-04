'use client'

import type { CSSProperties } from 'react'
import {
  animationById,
  backgroundCss,
  fontNameForId,
  getBorderColor,
  getBorderId,
  type TierId,
} from '@/lib/buzzboard-config'

export type ShoutoutCardProps = {
  message: string
  senderName?: string | null
  tier?: TierId
  background: string
  textColor: string
  font: string
  border: string
  /** Optional secondary color for double-color marquee or accent borders */
  secondaryBorderColor?: string
  /** Optional contrast scrim overlay for high-detail Pizazz scenes */
  contrastScrim?: boolean
  effect: string
  size?: 'preview' | 'display'
  secondsLeft?: number
  price?: string
  className?: string
}

const animationDecorations: Record<string, number> = {
  fireworks: 12,
  confetti: 20,
  'star-shower': 14,
  flames: 12,
  'disco-flash': 8,
  spotlight: 4,
  pulse: 4,
  neon: 6,
  shimmer: 8,
}

export function ShoutoutCard({
  message,
  senderName,
  tier,
  background,
  textColor,
  font,
  border,
  secondaryBorderColor,
  contrastScrim = false,
  effect,
  size = 'display',
  secondsLeft,
  price,
  className = '',
}: ShoutoutCardProps) {
  const selectedBorder = getBorderId(border) || 'none'
  const primaryMarqueeColor = getBorderColor(border) || '#f59e0b'
  const accentMarqueeColor = secondaryBorderColor || '#ec4899'
  const selectedEffect = animationById[effect]?.id ?? animationById.static?.id ?? 'static'
  const resolvedFontLabel = fontNameForId(font) || font
  const fontCssVariable = `--font-${font.replaceAll(/[^a-zA-Z0-9-]/g, '-')}`

  const cardStyle = {
    background: backgroundCss(background),
    color: textColor,
    fontFamily: `var(${fontCssVariable}, "${resolvedFontLabel}"), ui-sans-serif, system-ui, sans-serif`,
    '--marquee-color': primaryMarqueeColor,
    '--marquee-color-secondary': accentMarqueeColor,
  } as CSSProperties

  const particleCount = animationDecorations[selectedEffect] ?? 0
  const trimmedSender = senderName?.trim()
  const showScrim = contrastScrim || background.startsWith('pizazz')

  return (
    <article
      className={`shoutout-card shoutout-card-${size} border-${selectedBorder} effect-${selectedEffect} ${className}`.trim()}
      style={cardStyle}
    >
      <div className={`shoutout-scene scene-${background}`} aria-hidden="true" />
      {showScrim && <div className="shoutout-scrim" aria-hidden="true" />}

      {particleCount > 0 &&
        Array.from({ length: particleCount }, (_, index) => (
          <span
            key={`${selectedEffect}-${index}`}
            className={`card-particle particle-${index % 6}`}
            aria-hidden="true"
          />
        ))}

      <p className="shoutout-message">{message}</p>

      {trimmedSender && (
        <span className="shoutout-sender">FROM {trimmedSender}</span>
      )}

      {tier && (
        <span className="shoutout-tier">
          {tier.toUpperCase()}
          {price ? ` · ${price}` : ''}
        </span>
      )}

      {typeof secondsLeft === 'number' && (
        <span className="shoutout-countdown">
          <strong>{secondsLeft}</strong>
          <small>SEC</small>
        </span>
      )}
    </article>
  )
}