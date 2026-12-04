import { NextResponse } from 'next/server'
import { backgrounds, borders, effects, fonts, getBorderId, isHexColor, tierPrice, type TierId } from '@/lib/buzzboard-config'
import { containsBlockedLanguage } from '@/lib/moderation'
import { getSupabaseServerClient } from '@/lib/supabase/server'

const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'
const allowedDurations = new Set([30, 60, 90])
const tierIds = new Set<TierId>(['standard', 'hype', 'pizazz'])
const allowedBackgrounds = new Set(backgrounds.map((item) => item.id))
const allowedFonts = new Set(fonts.map((item) => item.id))
const allowedBorders = new Set(borders.map((item) => item.id))
const allowedEffects = new Set(effects.map((item) => item.id))

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function POST(request: Request) {
  if (!demoMode) {
    return NextResponse.json({ error: 'Paid checkout is not enabled for this project yet.' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!isRecord(body)) return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })

  const screenId = body.screenId
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const senderName = typeof body.senderName === 'string' ? body.senderName.trim() : ''
  const tier = body.tier
  const background = body.background
  const textColor = body.textColor
  const font = body.font
  const border = body.border
  const effect = body.effect
  const duration = body.duration

  if (typeof screenId !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(screenId)) {
    return NextResponse.json({ error: 'This screen link is not valid.' }, { status: 400 })
  }
  if (!message || message.length > 100 || containsBlockedLanguage(message)) {
    return NextResponse.json({ error: 'Please edit your message before sending.' }, { status: 400 })
  }
  if (senderName.length > 20 || containsBlockedLanguage(senderName)) {
    return NextResponse.json({ error: 'Please edit the sender name before sending.' }, { status: 400 })
  }
  if (typeof tier !== 'string' || !tierIds.has(tier as TierId)
    || typeof background !== 'string' || (!allowedBackgrounds.has(background) && !(background.startsWith('custom:') && isHexColor(background.slice(7))))
    || typeof textColor !== 'string' || !isHexColor(textColor)
    || typeof font !== 'string' || !allowedFonts.has(font)
    || typeof border !== 'string' || !allowedBorders.has(getBorderId(border)) || (getBorderId(border) === 'double-color-marquee' && !isHexColor(border.slice('double-color-marquee:'.length)))
    || typeof effect !== 'string' || !allowedEffects.has(effect)
    || typeof duration !== 'number' || !allowedDurations.has(duration)) {
    return NextResponse.json({ error: 'Some design choices are invalid. Please refresh and try again.' }, { status: 400 })
  }

  const requestedTier = tier as TierId
  const selectedFont = fonts.find((option) => option.id === font)
  const selectedBackground = backgrounds.find((option) => option.id === background)
  const selectedBorder = borders.find((option) => option.id === getBorderId(border))
  const selectedEffect = effects.find((option) => option.id === effect)
  const customBackground = typeof background === 'string' && background.startsWith('custom:') && isHexColor(background.slice(7))
  const customGradient = typeof background === 'string' && background.startsWith('gradient:') && background.split(':').slice(1).every(isHexColor) && background.split(':').length === 3
  const textColorTier = textColor === '#FFE59A' ? 'pizazz' : 'standard'
  const requiredTier = Math.max(
    selectedFont ? tierPrice[selectedFont.tier] : 0,
    selectedBackground ? tierPrice[selectedBackground.tier] : customGradient ? tierPrice.hype : 0,
    selectedBorder ? tierPrice[selectedBorder.tier] : 0,
    selectedEffect ? tierPrice[selectedEffect.tier] : 0,
    tierPrice[textColorTier],
  )
  if (!selectedFont || !selectedBackground && !customBackground && !customGradient || !selectedBorder || !selectedEffect || requiredTier > tierPrice[requestedTier]) {
    return NextResponse.json({ error: 'Please select the tier that matches your design.' }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()
  const { error } = await supabase.from('messages').insert({
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    screen_id: screenId,
    message,
    sender_name: senderName,
    tier,
    bg_color: background,
    text_color: textColor,
    font_family: font,
    border_style: border,
    sub_effect: effect,
    header_tag: null,
    duration_seconds: duration,
    paid: false,
  })

  if (error) {
    return NextResponse.json({ error: 'Your shoutout could not be saved. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
