'use client'

import type { CSSProperties } from 'react'
import {
  animationById,
  backgroundCss,
  fontNameForId,
  getBorderColor,
  getBorderId,
  pizazzBackgrounds,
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

const CUSTOM_SVG_BORDERS = new Set(['hearts', 'martini-glasses', 'wavy'])
const PIZAZZ_BACKGROUND_IDS = new Set(pizazzBackgrounds.map((item) => item.id))

function resolveBackgroundImageUrl(background: string): string | null {
  if (!background) return null
  if (
    background.startsWith('http://') ||
    background.startsWith('https://') ||
    background.startsWith('/')
  ) {
    return background
  }
  return null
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
  const isPizazzBackground = PIZAZZ_BACKGROUND_IDS.has(background) || background.startsWith('pizazz')
  const showScrim = contrastScrim || tier === 'pizazz' || isPizazzBackground
  const backgroundImageUrl = resolveBackgroundImageUrl(background)
  const borderClass = CUSTOM_SVG_BORDERS.has(selectedBorder)
    ? `shoutout-custom-border border-${selectedBorder}`
    : `border-${selectedBorder}`
  const animationClass =
    selectedEffect !== 'static'
      ? `effect-${selectedEffect} shoutout-animate-float`
      : `effect-${selectedEffect}`

  return (
    <article
      className={`shoutout-card shoutout-card-${size} relative flex items-center justify-center overflow-hidden ${borderClass} ${animationClass} ${className}`.trim()}
      style={cardStyle}
    >
      {backgroundImageUrl && (
        <img
          src={backgroundImageUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />
      )}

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

      <div className="relative z-20 flex flex-col items-center justify-center text-center">
        <p className="shoutout-message">{message}</p>

        {trimmedSender && (
          <span className="shoutout-sender">FROM {trimmedSender}</span>
        )}
      </div>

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
