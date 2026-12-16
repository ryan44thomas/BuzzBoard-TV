'use client'

import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { ArrowUpRight, Maximize2, Radio, ScanLine } from 'lucide-react'
import { type TierId } from '@/lib/buzzboard-config'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { BrandLockup } from '@/components/brand-lockup'
import { ShoutoutCard } from '@/components/shoutout-card'
import { venueNameForScreenId } from '@/lib/venue-name'

type Shoutout = {
  id: string
  message: string
  sender_name: string | null
  tier: TierId
  bg_color: string
  text_color: string
  font_family: string
  border_style: string
  sub_effect: string
  duration_seconds: number
  created_at: string
  startedAt?: number
}

const samples: Shoutout[] = [
  { id: 'sample-1', message: "BUY JAKE A BEER — HE'S AT THE PATIO BAR!", sender_name: 'The Boys', tier: 'standard', bg_color: 'blue', text_color: '#FFFFFF', font_family: 'inter', border_style: 'none', sub_effect: 'static', duration_seconds: 30, created_at: '' },
  { id: 'sample-2', message: 'HAPPY 5TH ANNIVERSARY SARAH & MIKE! CHEERS TO MANY MORE!', sender_name: 'Tom & Stacy', tier: 'hype', bg_color: 'red-gradient', text_color: '#FFFFFF', font_family: 'space-grotesk', border_style: 'none', sub_effect: 'static', duration_seconds: 30, created_at: '' },
  { id: 'sample-3', message: 'HAPPY 21ST BIRTHDAY MAYA! SHOTS AT MIDNIGHT!', sender_name: 'Your Besties', tier: 'pizazz', bg_color: 'bday-presents', text_color: '#FFFFFF', font_family: 'bungee', border_style: 'vegas-bulbs', sub_effect: 'confetti', duration_seconds: 30, created_at: '' },
  { id: 'sample-4', message: 'BRIDE SQUAD IN THE BUILDING! BUY EMILY A DRINK!', sender_name: 'Team Bride', tier: 'pizazz', bg_color: 'wedding', text_color: '#FFFFFF', font_family: 'righteous', border_style: 'roses', sub_effect: 'fireworks', duration_seconds: 30, created_at: '' },
]

function normalizeBackground(value: string) {
  const legacy: Record<string, string> = {
    white_on_black: 'black', black_on_white: 'white', electric_cyan: 'blue', hot_magenta: 'purple', crimson_red: 'red', royal_purple: 'purple',
    synthwave_horizon: 'purple-gradient', gold_velvet: 'vip', midnight_ember: 'red-gradient', cyber_grid: 'blue-gradient', aurora_wave: 'beach',
    plasma_storm: 'space', royal_gold_foil: 'vip', emerald_neon: 'green-gradient', sunset_drive: 'city', laser_lattice: 'stadium', deep_galaxy: 'space',
    ruby_spotlight: 'red-gradient', electric_cobalt: 'blue-gradient', champagne_shimmer: 'wedding',
  }
  return legacy[value] ?? value
}

function normalizeEffect(value: string) {
  const legacy: Record<string, string> = { none: 'static', zoom_slam: 'zoom-slam', spotlight_sweep: 'spotlight-sweep', heartbeat_bounce: 'heartbeat-bounce', neon_pulse: 'neon-pulse', star_shower: 'star-shower', fire: 'flames', ticker_slide: 'static' }
  return legacy[value] ?? value
}

function normalizeBorder(value: string) {
  const legacy: Record<string, string> = { vegas_bulbs: 'vegas-bulbs', chrome_bevel: 'chrome-bevel', double_gold_marquee: 'double-gold-marquee', neon_cyan_glow: 'double-color-marquee:#00D5E8', hot_magenta_pulse: 'double-color-marquee:#E64B94', synthwave_dual_glow: 'wavy', retro_arcade_frame: 'chrome-bevel', fire_edge: 'wavy', laser_corners: 'double-color-marquee:#38BDEB', dashed_vip_ticket: 'double-gold-marquee', electric_gradient_ring: 'wavy', spotlight_frame: 'chrome-bevel', neon_pink_double: 'double-color-marquee:#E64B94', championship_gold: 'double-gold-marquee' }
  return legacy[value] ?? value
}

function parseBorderStyle(borderValue: string): { border: string; secondaryBorderColor?: string } {
  const separatorIndex = borderValue.indexOf(':')
  if (separatorIndex === -1) {
    return { border: borderValue }
  }
  const baseBorder = borderValue.slice(0, separatorIndex)
  const customColor = borderValue.slice(separatorIndex + 1).trim()
  return {
    border: baseBorder,
    secondaryBorderColor: customColor || undefined,
  }
}

function priceForTier(tier: TierId) {
  return tier === 'standard' ? '$1.99' : tier === 'hype' ? '$2.99' : '$4.99'
}

export function TvDisplay({ screenId }: { screenId: string }) {
  const [qrCode, setQrCode] = useState('')
  const [queue, setQueue] = useState<Shoutout[]>([])
  const [active, setActive] = useState<Shoutout | null>(null)
  const [connection, setConnection] = useState<'connecting' | 'live' | 'offline'>('connecting')
  const [sampleIndex, setSampleIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const shown = active ?? samples[sampleIndex]
  const parsedShownBorder = parseBorderStyle(shown.border_style)
  const parsedActiveBorder = active ? parseBorderStyle(active.border_style) : null

  useEffect(() => {
    type WakeLockNavigator = Navigator & { wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> } }
    const wakeLockNavigator = navigator as WakeLockNavigator
    let lock: { release: () => Promise<void> } | null = null
    let disposed = false
    const requestWakeLock = async () => {
      if (document.visibilityState !== 'visible' || !wakeLockNavigator.wakeLock) return
      try { await lock?.release(); lock = await wakeLockNavigator.wakeLock.request('screen'); if (disposed) await lock.release() } catch { /* Wake locks are optional. */ }
    }
    document.addEventListener('visibilitychange', requestWakeLock)
    void requestWakeLock()
    return () => { disposed = true; document.removeEventListener('visibilitychange', requestWakeLock); void lock?.release().catch(() => {}) }
  }, [])

  useEffect(() => {
    let cancelled = false
    const link = `${window.location.origin}/play/${encodeURIComponent(screenId)}`
    QRCode.toDataURL(link, { width: 280, margin: 1, errorCorrectionLevel: 'H', color: { dark: '#070B19', light: '#FFFFFF' } })
      .then((url) => {
        if (!cancelled) setQrCode(url)
      })
      .catch(() => {
        if (!cancelled) setQrCode('')
      })
    return () => {
      cancelled = true
    }
  }, [screenId])

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    const channel = supabase.channel(`tv-messages-${screenId}`).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `screen_id=eq.${screenId}` }, (payload) => {
      const row = payload.new as Partial<Shoutout>
      if (typeof row.id !== 'string' || typeof row.message !== 'string') return
      const message: Shoutout = {
        id: row.id, message: row.message, sender_name: typeof row.sender_name === 'string' ? row.sender_name : null,
        tier: row.tier === 'hype' || row.tier === 'pizazz' ? row.tier : 'standard',
        bg_color: normalizeBackground(typeof row.bg_color === 'string' ? row.bg_color : 'black'),
        text_color: typeof row.text_color === 'string' ? row.text_color : '#FFFFFF',
        font_family: typeof row.font_family === 'string' ? row.font_family : 'inter',
        border_style: normalizeBorder(typeof row.border_style === 'string' ? row.border_style : 'none'),
        sub_effect: normalizeEffect(typeof row.sub_effect === 'string' ? row.sub_effect : 'static'),
        duration_seconds: row.duration_seconds === 60 || row.duration_seconds === 90 ? row.duration_seconds : 30,
        created_at: typeof row.created_at === 'string' ? row.created_at : new Date().toISOString(),
      }
      setQueue((items) => [...items, message])
    }).subscribe((status) => setConnection(status === 'SUBSCRIBED' ? 'live' : status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' ? 'offline' : 'connecting'))
    return () => { void supabase.removeChannel(channel) }
  }, [screenId])

  useEffect(() => {
    if (active || queue.length === 0) return
    setActive({ ...queue[0], startedAt: Date.now() })
    setQueue((items) => items.slice(1))
  }, [active, queue])

  useEffect(() => {
    if (!active) return
    const startedAt = active.startedAt ?? Date.now()
    const durationMs = active.duration_seconds * 1000
    const update = () => setSecondsLeft(Math.max(0, Math.ceil((startedAt + durationMs - Date.now()) / 1000)))
    update()
    const ticker = window.setInterval(update, 250)
    const advance = window.setTimeout(() => setActive(null), Math.max(0, startedAt + durationMs - Date.now()))
    return () => { window.clearInterval(ticker); window.clearTimeout(advance) }
  }, [active])

  useEffect(() => {
    if (active) return
    const timer = window.setInterval(() => setSampleIndex((index) => (index + 1) % samples.length), 6000)
    return () => window.clearInterval(timer)
  }, [active])

  const isIdle = !active
  return <main className={`tv-shell ${active ? 'has-active-shoutout' : ''}`}>
    <section className={`tv-stage ${isIdle ? 'tv-idle' : 'tv-live'}`} aria-live="polite" aria-atomic="true">
      <header className="tv-topline"><BrandLockup variant="tv" /><div className="tv-header-meta"><span className="venue-pill">VENUE · {venueNameForScreenId(screenId)}</span><div className="live-indicator"><span className={`live-dot ${connection}`} />{connection === 'live' ? 'ON AIR' : connection === 'offline' ? 'RECONNECTING' : 'CONNECTING'}</div></div></header>
      <section className="tv-center">
        {isIdle ? <>
          <div className="idle-brand"><h1>Put Your Message<br /><span>on the Big Screen.</span></h1><p>Scan in. Shout out. Make the night.</p></div>
          <ShoutoutCard
            key={shown.id}
            className="sample-card"
            message={shown.message}
            senderName={shown.sender_name}
            tier={shown.tier}
            price={priceForTier(shown.tier)}
            background={shown.bg_color}
            textColor={shown.text_color}
            font={shown.font_family}
            border={parsedShownBorder.border}
            secondaryBorderColor={parsedShownBorder.secondaryBorderColor}
            contrastScrim={shown.tier === 'pizazz'}
            effect={shown.sub_effect}
            watermark="tv"
          />
          <div className="slideshow-pips" aria-label={`Sample ${sampleIndex + 1} of ${samples.length}`}>{samples.map((sample, index) => <span key={sample.id} className={index === sampleIndex ? 'is-active' : ''} />)}</div>
        </> : active && parsedActiveBorder && (
          <ShoutoutCard
            key={active.id}
            className="live-card"
            message={active.message}
            senderName={active.sender_name}
            tier={active.tier}
            price={priceForTier(active.tier)}
            background={active.bg_color}
            textColor={active.text_color}
            font={active.font_family}
            border={parsedActiveBorder.border}
            secondaryBorderColor={parsedActiveBorder.secondaryBorderColor}
            contrastScrim={active.tier === 'pizazz'}
            effect={active.sub_effect}
            secondsLeft={secondsLeft}
            watermark="tv"
          />
        )}
      </section>
      <footer className="tv-footer"><span className="queue-status"><Radio aria-hidden="true" /> {active ? `${queue.length} WAITING NEXT` : 'READY FOR YOUR SHOUTOUT'}</span></footer>
    </section>
    {active && <a className="qr-bug" href={`/play/${encodeURIComponent(screenId)}`} aria-label={`Scan to post a shoutout starting at $1.99 for screen ${screenId}`}>{qrCode && <img src={qrCode} alt="" />}<span><strong>Scan to Post</strong><small>Starting at $1.99</small></span></a>}
    <button className="fullscreen-toggle" type="button" aria-label="Toggle fullscreen" title="Toggle fullscreen" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen?.().catch(() => {}); else void document.documentElement.requestFullscreen?.().catch(() => {}) }}><Maximize2 aria-hidden="true" /></button>
    <aside className="qr-panel"><div className="qr-top"><span>BUZZBOARD TV</span><ArrowUpRight aria-hidden="true" /></div><div className="qr-copy"><h2>Scan to Take Over the Screen.</h2><p>Choose a vibe, build your shoutout, and let the whole room see it.</p></div><div className="qr-wrap">{qrCode ? <img src={qrCode} alt="QR code linking to this screen’s shoutout studio" /> : <div className="qr-loading"><ScanLine aria-hidden="true" /></div>}</div><h3>Scan to Send a Customizable Shoutout.<br /><span>Starting at $1.99</span></h3><div className="qr-bottom"><span>OPEN ON YOUR PHONE</span><code>/play/{screenId}</code></div></aside>
  </main>
}
