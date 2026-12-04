import { backgroundColors, getBorderColor, getBorderId, fontNameForId } from '@/lib/buzzboard-config'

type FrameOptions = {
  message: string
  senderName: string
  tier: string
  background: string
  textColor: string
  font: string
  border: string
  effect: string
  time: number
}

function mixColor(color: string, amount: number) {
  const channel = color.slice(1).match(/.{2}/g)?.map((part) => Number.parseInt(part, 16)) ?? [32, 32, 32]
  return `#${channel.map((value) => Math.round(value + (255 - value) * amount).toString(16).padStart(2, '0')).join('')}`
}

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath()
  context.roundRect(x, y, width, height, radius)
}

function drawBorder(context: CanvasRenderingContext2D, border: string, color: string, time: number) {
  const id = getBorderId(border)
  if (id === 'none') return

  const { width, height } = context.canvas
  const inset = id === 'double-gold-marquee' || id === 'double-color-marquee' || id === 'chrome-bevel' ? 34 : 24

  context.save()
  context.lineWidth = id === 'vegas-bulbs' ? 7 : 9
  context.shadowBlur = 18

  if (id === 'neon-cyan-glow') {
    context.strokeStyle = '#00F0FF'
    context.shadowColor = '#00F0FF'
  } else if (id === 'hot-magenta-pulse') {
    context.strokeStyle = '#FF2A85'
    context.shadowColor = '#FF2A85'
  } else if (id === 'synthwave-dual-glow') {
    context.strokeStyle = '#00F0FF'
    context.shadowColor = '#FF2A85'
  } else if (id === 'fire-edge') {
    context.strokeStyle = '#FF7B44'
    context.shadowColor = '#FF2A85'
  } else if (id === 'spotlight-frame') {
    context.strokeStyle = '#FFFFFF'
    context.shadowColor = '#FFFFFF'
  } else if (id === 'double-gold-marquee') {
    context.strokeStyle = '#D4AF55'
    context.shadowColor = 'rgba(244,208,111,.45)'
  } else if (id === 'chrome-bevel') {
    context.strokeStyle = '#DCE5F9'
    context.shadowColor = 'rgba(255,255,255,.35)'
  } else if (id === 'double-color-marquee') {
    const custom = getBorderColor(border)
    context.strokeStyle = custom
    context.shadowColor = custom
  } else {
    context.strokeStyle = color
    context.shadowColor = color
  }

  if (id === 'wavy') context.setLineDash([24, 12])
  if (id === 'double-gold-marquee' || id === 'double-color-marquee') context.lineWidth = 8

  roundedRect(context, inset, inset, width - inset * 2, height - inset * 2, 48)
  context.stroke()

  if (id === 'double-gold-marquee' || id === 'double-color-marquee') {
    context.lineWidth = 3
    roundedRect(context, inset + 18, inset + 18, width - (inset + 18) * 2, height - (inset + 18) * 2, 38)
    context.stroke()
  }

  if (id === 'vegas-bulbs') {
    context.setLineDash([])
    context.shadowBlur = 10
    context.shadowColor = '#FFE7A6'
    for (let x = inset + 24; x < width - inset; x += 56) {
      for (const y of [inset, height - inset]) {
        context.fillStyle = Math.sin(time * 5 + x * 0.05) > 0 ? '#FFE7A6' : '#D5A948'
        context.beginPath()
        context.arc(x, y, 9, 0, Math.PI * 2)
        context.fill()
      }
    }
    for (let y = inset + 56; y < height - inset; y += 56) {
      for (const x of [inset, width - inset]) {
        context.fillStyle = Math.cos(time * 5 + y * 0.05) > 0 ? '#FFE7A6' : '#D5A948'
        context.beginPath()
        context.arc(x, y, 9, 0, Math.PI * 2)
        context.fill()
      }
    }
  }

  context.restore()
}

export function drawShoutoutFrame(context: CanvasRenderingContext2D, options: FrameOptions) {
  const { message, senderName, tier, background, textColor, font, border, effect, time } = options
  const { width, height } = context.canvas
  const [start, end] = backgroundColors(background)

  const gradient = context.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, start)
  gradient.addColorStop(1, end)
  context.fillStyle = gradient
  context.fillRect(0, 0, width, height)

  const shade = context.createLinearGradient(0, height * 0.25, 0, height * 0.82)
  shade.addColorStop(0, 'rgba(0,0,0,0.14)')
  shade.addColorStop(0.5, 'rgba(0,0,0,0.48)')
  shade.addColorStop(1, 'rgba(0,0,0,0.16)')
  context.fillStyle = shade
  context.fillRect(0, 0, width, height)

  if (effect === 'disco-flash') {
    context.fillStyle = `rgba(255,255,255,${Math.max(0, Math.sin(time * Math.PI * 2)) * 0.2})`
    context.fillRect(0, 0, width, height)
  }

  if (effect === 'spotlight-sweep') {
    const x = ((time / 5.5) % 1) * width * 1.5 - width * 0.25
    const light = context.createLinearGradient(x - 180, 0, x + 180, height)
    light.addColorStop(0, 'rgba(255,255,255,0)')
    light.addColorStop(0.5, 'rgba(255,255,255,.24)')
    light.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = light
    context.fillRect(0, 0, width, height)
  }

  if (effect === 'fireworks' || effect === 'confetti' || effect === 'star-shower' || effect === 'flames') {
    for (let index = 0; index < 92; index += 1) {
      const phase = (time / 5.5 + (index * 0.137) % 1) % 1
      const x = (index * 283 + (effect === 'star-shower' ? 0 : phase * 210)) % width
      const y = effect === 'flames' ? height - phase * height : (index * 131 + phase * height) % height
      context.globalAlpha = 0.22 + Math.abs(Math.sin(time * 3.2 + index)) * 0.56
      context.fillStyle = index % 3 === 0 ? '#FFD76A' : index % 3 === 1 ? '#F27691' : '#FFFFFF'
      if (effect === 'confetti') {
        context.save()
        context.translate(x, y)
        context.rotate(time * 2 + index)
        context.fillRect(-7, -15, 14, 30)
        context.restore()
      } else {
        context.beginPath()
        context.arc(x, y, effect === 'fireworks' ? 7 + (index % 4) : 5, 0, Math.PI * 2)
        context.fill()
      }
    }
    context.globalAlpha = 1
  }

  drawBorder(context, border, textColor, time)

  const pulse =
    effect === 'zoom-slam'
      ? 1 + Math.abs(Math.sin(time * Math.PI * 2)) * 0.08
      : effect === 'heartbeat-bounce'
        ? 1 + Math.max(0, Math.sin(time * Math.PI * 2.8)) * 0.035
        : 1

  context.save()
  context.translate(width / 2, height / 2 - (senderName ? 20 : 0))
  context.scale(pulse, pulse)
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = textColor
  context.shadowColor = textColor
  context.shadowBlur = effect === 'neon-pulse' ? 20 + Math.abs(Math.sin(time * Math.PI * 2)) * 32 : 12

  const fontName = fontNameForId(font).replaceAll('"', '')
  const isPixel = font === 'press-start-2p'
  const fontSize = isPixel ? 48 : message.length > 42 ? 74 : message.length > 24 ? 92 : 116
  context.font = `700 ${fontSize}px "${fontName}", sans-serif`

  const maxWidth = width * 0.78
  const words = message.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)

  const shownLines = lines.slice(0, 4)
  const lineHeight = fontSize * 1.22
  shownLines.forEach((item, index) =>
    context.fillText(item, 0, (index - (shownLines.length - 1) / 2) * lineHeight, maxWidth)
  )
  context.restore()

  context.shadowBlur = 0
  context.fillStyle = textColor
  context.textAlign = 'center'
  context.font = '700 28px Arial, sans-serif'
  if (senderName) context.fillText(`FROM ${senderName.toUpperCase()}`, width / 2, height - 150)

  context.fillStyle = background === 'wedding' ? mixColor(start, 0.3) : '#FFFFFF'
  context.font = '700 22px Arial, sans-serif'
  context.fillText(tier.toUpperCase(), width - 145, height - 72)
}