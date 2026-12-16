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
  watermark?: 'tv' | 'phone'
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

const CUSTOM_BORDERS = new Set([
  'hearts',
  'martini-glasses',
  'wavy',
  'roses',
  'sunflowers',
  'birthday-cakes',
  'fire-edge',
])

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
  effect,
  size = 'display',
  secondsLeft,
  price,
  className = '',
  watermark,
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
  const backgroundImageUrl = resolveBackgroundImageUrl(background)
  const borderClass = CUSTOM_BORDERS.has(selectedBorder)
    ? `shoutout-custom-border border-${selectedBorder}`
    : `border-${selectedBorder}`

  return (
    <article
    className={`relative shoutout-card shoutout-card-${size} bg-${background} effect-${selectedEffect} ${borderClass} ${className}`.trim()}
      style={cardStyle}
    >
      {backgroundImageUrl && (
        <img
          src={backgroundImageUrl}
          alt=""
          aria-hidden="true"
          className="shoutout-bg-image"
        />
      )}

      {particleCount > 0 && (
        <div className="shoutout-particles" aria-hidden="true">
          {Array.from({ length: particleCount }, (_, index) => (
            <span
              key={`${selectedEffect}-${index}`}
              className={`card-particle particle-${index % 6}`}
            />
          ))}
        </div>
      )}

      <div className="shoutout-content">
        <p className="shoutout-message">{message}</p>

        {trimmedSender && (
          <span className="shoutout-sender">FROM {trimmedSender}</span>
        )}
      </div>

        {tier && watermark !== 'phone' && (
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
     {watermark && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 ${
            watermark === 'tv'
              ? 'bottom-5 right-6 opacity-100'
              : 'bottom-3 right-3.5 opacity-65'
          }`}
        >
          <img
            src={watermark === 'tv' ? '/logo.png' : '/buzzboard_transparent.png'}
            alt=""
            className={
              watermark === 'tv'
                ? 'h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]'
                : 'h-7 w-auto object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]'
            }
          />
        </div>
      )}
      </article>
    )
}
