import {
  backgroundColors,
  fontNameForId,
  getBorderColor,
  getBorderId,
  textColorForBackground,
} from '@/lib/buzzboard-config'

export type ShoutoutCanvasOptions = {
  message: string
  senderName?: string | null
  background: string
  textColor?: string
  font: string
  border: string
  effect?: string
  width?: number
  height?: number
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (!words.length) return ['']

  const lines: string[] = []
  let currentLine = words[0]

  for (let i = 1; i < words.length; i++) {
    const testLine = `${currentLine} ${words[i]}`
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine
    } else {
      lines.push(currentLine)
      currentLine = words[i]
    }
  }
  lines.push(currentLine)
  return lines
}

export function drawShoutoutFrame(
  canvas: HTMLCanvasElement,
  options: ShoutoutCanvasOptions
) {
  const width = options.width ?? 1200
  const height = options.height ?? 675
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const [startColor, endColor] = backgroundColors(options.background)
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, startColor)
  gradient.addColorStop(1, endColor)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  const borderId = getBorderId(options.border)
  const borderColor = getBorderColor(options.border)
  if (borderId !== 'none') {
    ctx.save()
    ctx.lineWidth = 14
    ctx.strokeStyle =
      borderId === 'fire-edge'
        ? '#ff6a1a'
        : borderId === 'roses'
          ? '#e11d48'
          : borderId === 'sunflowers'
            ? '#facc15'
            : borderId === 'birthday-cakes'
              ? '#f472b6'
              : borderColor
    ctx.strokeRect(24, 24, width - 48, height - 48)
    ctx.restore()
  }

  const fontFamily = fontNameForId(options.font)
  const resolvedTextColor =
    options.textColor || textColorForBackground(options.background)

  ctx.save()
  ctx.fillStyle = resolvedTextColor
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  let fontSize = 68
  const maxWidth = width - 180
  let lines: string[] = []

  while (fontSize >= 28) {
    ctx.font = `800 ${fontSize}px "${fontFamily}", Arial, sans-serif`
    lines = wrapText(ctx, options.message, maxWidth)
    if (lines.length * fontSize * 1.2 <= height - 220) break
    fontSize -= 4
  }

  const lineHeight = fontSize * 1.18
  const totalTextHeight = lines.length * lineHeight
  const startY =
    height / 2 - totalTextHeight / 2 + lineHeight / 2 - (options.senderName ? 18 : 0)

  lines.forEach((line, index) => {
    ctx.fillText(line, width / 2, startY + index * lineHeight)
  })

  const sender = options.senderName?.trim()
  if (sender) {
    ctx.font = `700 22px monospace`
    ctx.globalAlpha = 0.85
    ctx.fillText(
      `FROM ${sender.toUpperCase()}`,
      width / 2,
      startY + lines.length * lineHeight + 28
    )
  }

  ctx.restore()
}

export const drawShoutoutCanvas = drawShoutoutFrame
