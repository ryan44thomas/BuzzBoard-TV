'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Download, Palette, RotateCcw, Sparkles } from 'lucide-react'
import {
  backgroundCss,
  borders,
  defaultTierStyle,
  effects,
  fonts,
  getBorderId,
  pizazzBackgrounds,
  gradientBackgrounds,
  solidBackgrounds,
  textColorForBackground,
  textColors,
  tierLabel,
  tierPrice,
  tierRank,
  timeOptions,
  type StudioOption,
  type TierId,
} from '@/lib/buzzboard-config'
import { containsBlockedLanguage } from '@/lib/moderation'
import { BrandLockup } from '@/components/brand-lockup'
import { ShoutoutCard } from '@/components/shoutout-card'
import { drawShoutoutFrame } from '@/lib/shoutout-canvas'
import { venueNameForScreenId } from '@/lib/venue-name'

type Keepsake = { file: File; url: string }
type MessageDraft = { message: string; senderName: string }
const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false'
const richGradientEnd = (hex: string) =>
  `#${hex
    .slice(1)
    .match(/.{2}/g)!
    .map((part) =>
      Math.min(255, Math.round(Number.parseInt(part, 16) * 0.46 + 105))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
const fontVariables: Record<string, string> = Object.fromEntries(
  fonts.map((item) => [item.id, `var(--font-${item.id})`]),
)

function BrandHeader({ screenId }: { screenId: string }) {
  return (
    <header className="mobile-top">
      <BrandLockup variant="mobile" />
      <span className="venue-pill">VENUE · {venueNameForScreenId(screenId)}</span>
    </header>
  )
}

function TierBadge({ value }: { value: TierId }) {
  return <span className={`tier-badge tier-${value}`}>{value.toUpperCase()}</span>
}

function OptionGrid({
  options,
  value,
  onSelect,
  groupName,
  preview = 'background',
}: {
  options: StudioOption[]
  value: string
  onSelect: (option: StudioOption) => void
  groupName: string
  preview?: 'background' | 'font' | 'border' | 'effect'
}) {
  return (
    <div className="option-grid" role="group" aria-label={groupName}>
      {options.map((option) => {
        const selected = (preview === 'border' ? getBorderId(value) : value) === option.id
        const swatchStyle: CSSProperties =
          preview === 'font'
            ? { fontFamily: `${fontVariables[option.id]}, sans-serif` }
            : preview === 'background'
              ? { background: backgroundCss(option.id) }
              : preview === 'border'
                ? {
                    border:
                      option.id === 'none'
                        ? '1px solid transparent'
                        : `3px solid ${
                            option.id === 'double-gold-marquee'
                              ? '#D4AF55'
                              : option.id === 'chrome-bevel'
                                ? '#DCE5F9'
                                : 'var(--primary)'
                          }`,
                  }
                : {
                    background:
                      option.id === 'static'
                        ? 'var(--background)'
                        : 'linear-gradient(130deg, #172344, #85467d)',
                  }
        return (
          <button
            key={option.id}
            type="button"
            className={`studio-option ${selected ? 'is-selected' : ''}`}
            aria-pressed={selected}
            onClick={() => onSelect(option)}
          >
            <span className={`option-swatch option-swatch-${preview}`} style={swatchStyle}>
              {preview === 'font' ? 'Aa' : option.label}
            </span>
            <span className="option-name">{option.label}</span>
            <span className="option-badges">
              <TierBadge value={option.tier} />
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function PatronForm({ screenId }: { screenId: string }) {
  const [stage, setStage] = useState<'welcome' | 'studio'>('welcome')
  const [tier, setTier] = useState<TierId>('standard')
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [font, setFont] = useState('inter')
  const [background, setBackground] = useState('black')
  const [textColor, setTextColor] = useState('#FFFFFF')
  const [effect, setEffect] = useState('static')
  const [border, setBorder] = useState('none')
  const [solidColor, setSolidColor] = useState('#2457C5')
  const [gradientColor, setGradientColor] = useState('#EF476F')
  const [gradientStart, setGradientStart] = useState('#163F8C')
  const [gradientEnd, setGradientEnd] = useState('#48B3F0')
  const [borderColor, setBorderColor] = useState('#C447D8')
  const [duration, setDuration] = useState(30)
  const [sending, setSending] = useState(false)
  const [exportStatus, setExportStatus] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState<MessageDraft | null>(null)
  const [keepsake, setKeepsake] = useState<Keepsake | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return () => {
      if (keepsake?.url) URL.revokeObjectURL(keepsake.url)
    }
  }, [keepsake])

  const total = useMemo(
    () => tierPrice[tier] + (timeOptions.find((option) => option.seconds === duration)?.extra ?? 0),
    [tier, duration],
  )
  const messageForScreen = message.trim() || 'Your shoutout will land here'

  function selectOption(option: StudioOption, update: (id: string) => void) {
    update(option.id)
    if (tierRank[option.tier] > tierRank[tier]) setTier(option.tier)
    if (
      option.id === 'white' ||
      option.id === 'black' ||
      option.id === 'red' ||
      option.id === 'blue' ||
      option.id === 'purple'
    ) {
      setTextColor(textColorForBackground(option.id))
    }
  }

  function chooseTier(nextTier: TierId) {
    const defaults = defaultTierStyle(nextTier)
    setTier(nextTier)
    setFont(defaults.font)
    setBackground(defaults.background)
    setTextColor(textColorForBackground(defaults.background))
    setEffect('static')
    setBorder('none')
    setStage('studio')
  }

  function resetToStandard() {
    chooseTier('standard')
    setDuration(30)
  }

async function createPngShoutoutAsset(): Promise<Keepsake> {
    if (!previewRef.current) throw new Error('The preview is still preparing. Please try again.')
    setExportStatus('Preparing a high-resolution PNG...')
    await document.fonts.ready
   
  const imgs = Array.from(previewRef.current.querySelectorAll('img'))
    await Promise.all(
      imgs.map(async (img) => {
        try {
          if (!img.complete) await img.decode().catch(() => {})
        } catch {
          // Keep going if decode isn't supported
        }
      }),
    )
const replacements: { img: HTMLImageElement; canvas: HTMLCanvasElement }[] = []
    for (const img of imgs) {
      const rect = img.getBoundingClientRect()
      const w = Math.round(rect.width) || img.naturalWidth
      const h = Math.round(rect.height) || img.naturalHeight
      if (!w || !h || !img.complete || img.naturalWidth === 0) continue

      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      canvas.className = img.className
      canvas.style.cssText = img.style.cssText
      canvas.style.width = `${rect.width || w}px`
      canvas.style.height = `${rect.height || h}px`

      const ctx = canvas.getContext('2d')
      if (!ctx) continue
      try {
        ctx.drawImage(img, 0, 0, w, h)
        img.replaceWith(canvas)
        replacements.push({ img, canvas })
      } catch {
        // Leave img as-is if drawing fails
      }
    }

    const { toBlob } = await import('html-to-image')
    let blob: Blob | null = null
    try {
      blob = await toBlob(previewRef.current, {
        pixelRatio: 1.5,
        cacheBust: false,
        backgroundColor: '#090B12',
      })
    } finally {
      for (const { img, canvas } of replacements) {
        canvas.replaceWith(img)
      }
    }

    if (!blob) throw new Error('Could not create your image. Please try again.')
    return {
      file: new File([blob], 'buzzboard-shoutout.png', { type: 'image/png' }),
      url: URL.createObjectURL(blob),
    }
  }

  async function createKeepsake(): Promise<Keepsake> {
    if (effect === 'static') {
      return createPngShoutoutAsset()
    }
    if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) {
      return createPngShoutoutAsset()
    }  
    setExportStatus('Recording a seamless 5.5-second loop…')
    await document.fonts.ready
    const canvas = document.createElement('canvas')
    canvas.width = 1920
    canvas.height = 1080
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Could not prepare your video. Please try again.')
    const stream = canvas.captureStream(30)
    const mimeType = [
      'video/mp4;codecs=h264',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm',
    ].find((type) => MediaRecorder.isTypeSupported(type))
    if (!mimeType) {
      stream.getTracks().forEach((track) => track.stop())
      return createPngShoutoutAsset()
    }
    let blob: Blob | null = null
try {
const recorder = new MediaRecorder(stream, { mimeType })
    const chunks: BlobPart[] = []
    const done = new Promise<Blob>((resolve, reject) => {
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data)
      }
      recorder.onerror = () => reject(new Error('Could not record your video. Please try again.'))
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }))
    })
    const startedAt = performance.now()
    const render = (now: number) => {
      const elapsed = (now - startedAt) / 1000
      drawShoutoutFrame(context, {
        message: messageForScreen,
        senderName: senderName.trim(),
        tier,
        background,
        textColor,
        font,
        border,
        effect,
        time: elapsed % 5.5,
      })
      if (elapsed < 5.5 && recorder.state === 'recording') requestAnimationFrame(render)
      else if (recorder.state === 'recording') recorder.stop()
    }
      recorder.start(100)
      requestAnimationFrame(render)
      blob = await done
    } catch {
      blob = null
    } finally {
      stream.getTracks().forEach((track) => track.stop())
    }

    if (!blob || !blob.size) {
      return createPngShoutoutAsset()
    }

    const extension = mimeType.startsWith('video/mp4') ? 'mp4' : 'webm'
    return {
      file: new File([blob], `buzzboard-shoutout.${extension}`, { type: mimeType }),
      url: URL.createObjectURL(blob),
    }
    }
async function saveShoutoutToDevice(file: File, url: string) {
  const nav = navigator as Navigator & {
    canShare?: (data?: ShareData) => boolean
  }
  if (nav.share && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: 'BuzzBoard Shoutout' })
      return
    } catch {
      // User cancelled share sheet; fall through to download link
    }
  }
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  link.remove()
}
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanMessage = message.trim()
    const cleanSender = senderName.trim()
    if (!cleanMessage || sending) return
    if (containsBlockedLanguage(cleanMessage) || containsBlockedLanguage(cleanSender)) {
      setError('Please change the wording before sending this shoutout.')
      return
    }
    if (!demoMode) {
      setError('Paid checkout is not enabled for this project yet.')
      return
    }
    setSending(true)
    setError('')
    try {
      const file = await createKeepsake()
      setExportStatus('Saving your shoutout…')
      const response = await fetch('/api/shoutouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          screenId,
          message: cleanMessage,
          senderName: cleanSender,
          tier,
          background,
          textColor,
          font,
          border: border === 'double-color-marquee' ? `${border}:${borderColor}` : border,
          effect,
          duration,
        }),
      })
      const result = (await response.json()) as { error?: string }
      if (!response.ok) throw new Error(result.error ?? 'Your shoutout could not be saved. Please try again.')
      setKeepsake(file)
      setSubmitted({ message: cleanMessage, senderName: cleanSender })
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your shoutout could not be saved. Please try again.')
    } finally {
      setSending(false)
      setExportStatus('')
    }
  }

  async function saveKeepsake() {
    if (!keepsake) return
    if (navigator.share && navigator.canShare?.({ files: [keepsake.file] })) {
      try {
        await navigator.share({ files: [keepsake.file], title: 'Your BuzzBoard shoutout' })
        return
      } catch (caught) {
        if (caught instanceof DOMException && caught.name === 'AbortError') return
      }
    }
    const link = document.createElement('a')
    link.href = keepsake.url
    link.download = keepsake.file.name
    link.click()
  }

  if (submitted)
    return (
      <main className="mobile-shell confirmation-shell">
        <BrandHeader screenId={screenId} />
        <section className="confirmation" aria-live="polite">
          <div className="confirmation-icon">
            <Check aria-hidden="true" />
          </div>
          <span className="form-eyebrow">YOU&apos;RE ON THE BOARD</span>
          <h1>
            That&apos;s going
            <br />
            on the big screen.
          </h1>
          <p className="confirmation-quote">&ldquo;{submitted.message}&rdquo;</p>
          <div className="confirmation-tier">
            <span>
              {tierLabel[tier]} · {timeOptions.find((option) => option.seconds === duration)?.label}
            </span>
            <strong>${total.toFixed(2)} · DEMO</strong>
          </div>
          <div className="keepsake-confirmation">
            <span className="keepsake-file-icon">{effect === 'static' ? 'PNG' : 'VIDEO'}</span>
            <div>
              <strong>Your keepsake is ready</strong>
              <small>{keepsake?.file.name ?? 'Save your shoutout to your camera roll'}</small>
            </div>
          </div>
          <button className="send-button save-button" type="button" onClick={saveKeepsake}>
            <Download aria-hidden="true" /> Save to Camera Roll
          </button>
          <a className="back-link" href={`/play/${encodeURIComponent(screenId)}`}>
            Send another shoutout <ArrowRight aria-hidden="true" />
          </a>
        </section>
        <footer className="mobile-bottom">
          BUZZBOARD TV <span>·</span> {screenId}
        </footer>
      </main>
    )

  if (stage === 'welcome') {
    const welcomeTiers: {
      id: TierId
      name: string
      price: number
      description: string
      includes: string
    }[] = [
      {
        id: 'standard',
        name: 'Standard',
        price: 1.99,
        description: 'Choose a bold solid color and a clean, high-contrast message.',
        includes: '5 solid colors · Inter Bold',
      },
      {
        id: 'hype',
        name: 'Hype',
        price: 2.99,
        description: 'Add rich gradients, custom color blends, and expressive display fonts.',
        includes: 'Gradient presets · 5 fonts',
      },
      {
        id: 'pizazz',
        name: 'Pizazz',
        price: 4.99,
        description: 'Build a full scene with ten blended backdrops, distinct borders, and animated loops.',
        includes: '10 scenes · 11 borders · 10 animations',
      },
    ]
    return (
      <main className="mobile-shell welcome-shell">
        <BrandHeader screenId={screenId} />
        <section className="welcome-intro">
          <div className="form-eyebrow">
            <Sparkles size={15} aria-hidden="true" /> YOUR MOMENT STARTS HERE
          </div>
          <h1>
            Choose Your
            <br />
            <span>Vibe.</span>
          </h1>
          <p className="helper-banner">
            Pick a starting tier, then preview every design choice live before sending.
          </p>
        </section>
        <div className="welcome-tier-list">
          {welcomeTiers.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`welcome-tier-card tier-card-${option.id}`}
              onClick={() => chooseTier(option.id)}
            >
              <div className="welcome-tier-top">
                <span className="welcome-tier-name">{option.name}</span>
                <strong>${option.price.toFixed(2)}</strong>
              </div>
              <p>{option.description}</p>
              <div className="welcome-tier-bottom">
                <span>{option.includes}</span>
                <span className="tier-badge tier-badge-invert">{option.id.toUpperCase()}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
        <footer className="mobile-bottom">
          BUZZBOARD TV <span>·</span> {screenId}
        </footer>
      </main>
    )
  }

  const borderValue = getBorderId(border) === 'double-color-marquee' ? borderColor : ''
  return (
    <main className="mobile-shell studio-shell">
      <BrandHeader screenId={screenId} />
      <div className="studio-topbar">
        <button type="button" className="back-link" onClick={() => setStage('welcome')}>
          <ArrowLeft aria-hidden="true" /> Change starting tier
        </button>
        <span className="demo-chip">DEMO MODE</span>
      </div>
      <section className="studio-preview-sticky" aria-label="Live TV preview">
        <div className="preview-title-row">
          <span>LIVE TV PREVIEW</span>
          <span className="preview-live">
            <i /> UPDATING
          </span>
        </div>
        <div ref={previewRef} className="preview-capture">
          <ShoutoutCard
            size="preview"
            message={messageForScreen}
            senderName={senderName}
            tier={tier}
            background={background}
            textColor={textColor}
            font={font}
            border={border === 'double-color-marquee' ? `${border}:${borderValue}` : border}
            contrastScrim={tier === 'pizazz' || background.startsWith('pizazz')}
            effect={effect}
            watermark="phone"
          />
        </div>
        <div className="active-tier-row">
          <span className="active-tier-pill">
            <TierBadge value={tier} /> {tierLabel[tier]} · ${tierPrice[tier].toFixed(2)}
          </span>
          {tier !== 'standard' && (
            <button type="button" className="reset-tier" onClick={resetToStandard}>
              <RotateCcw size={13} aria-hidden="true" /> Reset to Standard ($1.99)
            </button>
          )}
        </div>
      </section>

      <form className="shoutout-form studio-form" onSubmit={handleSubmit}>
        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">1</span>
            <div>
              <h2>Type Your Message</h2>
              <p>Keep it short, make it count.</p>
            </div>
          </div>
          <label className="field-label" htmlFor="shoutout-message">
            YOUR MESSAGE <TierBadge value="standard" />
            <span>{message.length}/100</span>
          </label>
          <textarea
            id="shoutout-message"
            value={message}
            maxLength={100}
            required
            rows={3}
            placeholder="Say something worth remembering…"
            onChange={(event) => setMessage(event.target.value)}
          />
          <label className="field-label" htmlFor="sender-name">
            FROM <TierBadge value="standard" />
          </label>
          <input
            id="sender-name"
            className="text-input"
            value={senderName}
            maxLength={20}
            placeholder="Optional — e.g., Table 4 or Ryan"
            onChange={(event) => setSenderName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229))
                event.preventDefault()
            }}
          />
        </section>

        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">2</span>
            <div>
              <h2>Font Type</h2>
              <p>Each tile previews its typeface.</p>
            </div>
          </div>
          <OptionGrid
            options={fonts}
            value={font}
            onSelect={(option) => selectOption(option, setFont)}
            groupName="Font type"
            preview="font"
          />
        </section>

        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">3</span>
            <div>
              <h2>Background</h2>
              <p>Solid colors, custom gradients, or a blended scene.</p>
            </div>
          </div>
          <h3 className="subsection-heading">
            Standard · Solid colors <TierBadge value="standard" />
          </h3>
          <OptionGrid
            options={solidBackgrounds}
            value={background}
            onSelect={(option) => {
              selectOption(option, setBackground)
              setTextColor(textColorForBackground(option.id))
            }}
            groupName="Standard solid backgrounds"
          />
          <label className="wheel-option">
            <span className="wheel-icon">
              <Palette size={17} aria-hidden="true" />
            </span>
            <span>
              <strong>Custom solid color</strong>
              <small>Choose any color</small>
            </span>
            <input
              aria-label="Custom solid background color"
              type="color"
              value={background.startsWith('custom:') ? background.slice(7) : solidColor}
              onChange={(event) => {
                setSolidColor(event.target.value)
                setBackground(`custom:${event.target.value}`)
                setTextColor(textColorForBackground(`custom:${event.target.value}`))
              }}
            />
          </label>
          <h3 className="subsection-heading">
            Hype · Gradients <TierBadge value="hype" />
          </h3>
          <OptionGrid
            options={gradientBackgrounds}
            value={background}
            onSelect={(option) => {
              selectOption(option, setBackground)
              setTextColor(textColorForBackground(option.id))
            }}
            groupName="Hype gradient backgrounds"
          />
          <div className="custom-gradient-panel">
            <strong>Build a custom gradient</strong>
            <small>Choose one rich color or blend two colors.</small>
            <label className="gradient-picker">
              <span>Single-color gradient</span>
              <input
                aria-label="Single-color gradient source"
                type="color"
                value={gradientColor}
                onChange={(event) => {
                  const color = event.target.value
                  setGradientColor(color)
                  const end = richGradientEnd(color)
                  const next = `gradient:${color}:${end}`
                  setBackground(next)
                  setTextColor(textColorForBackground(next))
                  if (tierRank[tier] < tierRank.hype) setTier('hype')
                }}
              />
            </label>
            <div className="gradient-picker-pair">
              <label className="gradient-picker">
                <span>First color</span>
                <input
                  aria-label="Custom gradient first color"
                  type="color"
                  value={gradientStart}
                  onChange={(event) => {
                    const first = event.target.value
                    setGradientStart(first)
                    const next = `gradient:${first}:${gradientEnd}`
                    setBackground(next)
                    setTextColor(textColorForBackground(next))
                    if (tierRank[tier] < tierRank.hype) setTier('hype')
                  }}
                />
              </label>
              <label className="gradient-picker">
                <span>Second color</span>
                <input
                  aria-label="Custom gradient second color"
                  type="color"
                  value={gradientEnd}
                  onChange={(event) => {
                    const second = event.target.value
                    setGradientEnd(second)
                    const next = `gradient:${gradientStart}:${second}`
                    setBackground(next)
                    setTextColor(textColorForBackground(next))
                    if (tierRank[tier] < tierRank.hype) setTier('hype')
                  }}
                />
              </label>
            </div>
          </div>
          <h3 className="subsection-heading">
            Pizazz · Blended scenes <TierBadge value="pizazz" />
          </h3>
          <OptionGrid
            options={pizazzBackgrounds}
            value={background}
            onSelect={(option) => {
              selectOption(option, setBackground)
              setTextColor(textColorForBackground(option.id))
            }}
            groupName="Pizazz blended scenes"
          />
        </section>

        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">4</span>
            <div>
              <h2>Text Color</h2>
              <p>Automatic contrast keeps the message legible.</p>
            </div>
          </div>
          <button
            type="button"
            className={`color-option ${textColor === textColorForBackground(background) ? 'is-selected' : ''}`}
            aria-pressed={textColor === textColorForBackground(background)}
            onClick={() => setTextColor(textColorForBackground(background))}
          >
            <span className="color-dot" style={{ background: textColorForBackground(background) }} />
            <span>Auto high-contrast</span>
            <TierBadge value="standard" />
          </button>
          {textColors.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`color-option ${textColor === item.id ? 'is-selected' : ''}`}
              aria-pressed={textColor === item.id}
              onClick={() => {
                setTextColor(item.id)
                if (tierRank[item.tier] > tierRank[tier]) setTier(item.tier)
              }}
            >
              <span className="color-dot" style={{ background: item.id }} />
              <span>{item.label}</span>
              <TierBadge value={item.tier} />
            </button>
          ))}
          <label className="wheel-option">
            <span className="wheel-icon">
              <Palette size={17} aria-hidden="true" />
            </span>
            <span>
              <strong>Custom text color</strong>
              <small>Choose a readable accent</small>
            </span>
            <input
              aria-label="Custom text color"
              type="color"
              value={textColor}
              onChange={(event) => {
                setTextColor(event.target.value)
                if (tierRank[tier] < tierRank.pizazz) setTier('pizazz')
              }}
            />
            <TierBadge value="pizazz" />
          </label>
        </section>

        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">5</span>
            <div>
              <h2>Animation</h2>
              <p>Preview your selection live; exports loop for 5.5 seconds.</p>
            </div>
          </div>
          <OptionGrid
            options={effects}
            value={effect}
            onSelect={(option) => selectOption(option, setEffect)}
            groupName="Animation"
            preview="effect"
          />
        </section>

        <section className="studio-step">
          <div className="step-heading">
            <span className="step-number">6</span>
            <div>
              <h2>Border Style</h2>
              <p>Eleven distinct frames, with an adjustable marquee.</p>
            </div>
          </div>
          <OptionGrid
            options={borders}
            value={border}
            onSelect={(option) => selectOption(option, setBorder)}
            groupName="Border style"
            preview="border"
          />
          {getBorderId(border) === 'double-color-marquee' && (
            <label className="wheel-option">
              <span className="wheel-icon">
                <Palette size={17} aria-hidden="true" />
              </span>
              <span>
                <strong>Marquee line color</strong>
                <small>Applied to both lines and the exported frame</small>
              </span>
              <input
                aria-label="Double color marquee line color"
                type="color"
                value={borderColor}
                onChange={(event) => setBorderColor(event.target.value)}
              />
            </label>
          )}
        </section>

        <section className="studio-step checkout-step">
          <div className="step-heading">
            <span className="step-number">7</span>
            <div>
              <h2>Screen Time &amp; Checkout</h2>
              <p>How long should your moment stay up?</p>
            </div>
          </div>
          <div className="duration-options" role="group" aria-label="Screen time">
            {timeOptions.map((option) => (
              <button
                key={option.seconds}
                type="button"
                className={`duration-option ${duration === option.seconds ? 'is-selected' : ''}`}
                aria-pressed={duration === option.seconds}
                onClick={() => setDuration(option.seconds)}
              >
                <strong>{option.label}</strong>
                <span>{option.note}</span>
              </button>
            ))}
          </div>
          <div className="keepsake-callout">
            <span className="keepsake-icon">{effect === 'static' ? 'PNG' : 'VIDEO'}</span>
            <p>
              <strong>Keepsake included:</strong>{' '}
              {effect === 'static'
                ? 'A full-resolution PNG using this exact card design.'
                : 'A 5.5-second animated loop, recorded at 30 fps and saved as MP4 when supported.'}
            </p>
          </div>
          {exportStatus && (
            <p className="export-status" role="status" aria-live="polite">
              {exportStatus}
            </p>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="send-button checkout-button"
            type="submit"
            disabled={!message.trim() || sending || !demoMode}
          >
            {sending ? (
              exportStatus || 'Preparing your shoutout…'
            ) : (
              <>
                {demoMode ? 'Launch Demo Shoutout' : 'Paid Checkout Unavailable'}{' '}
                <span>${total.toFixed(2)}</span>
                <ArrowRight aria-hidden="true" />
              </>
            )}
          </button>
          {!demoMode && (
            <p className="form-error" role="status">
              Demo Mode is disabled. Paid checkout has not been configured for this project.
            </p>
          )}
          <p className="form-footnote">Demo Mode · No payment will be collected</p>
        </section>
      </form>
      <footer className="mobile-bottom">
        BUZZBOARD TV <span>·</span> {screenId}
      </footer>
    </main>
  )
}
