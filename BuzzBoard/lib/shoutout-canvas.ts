import {
  backgroundColors,
  backgroundCss,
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
  logoSrc?: string
}

const imageCache = new Map<string, Promise<HTMLImageElement | null>>()

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined') return Promise.resolve(null)
  const existing = imageCache.get(src)
  if (existing) return existing

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })

  imageCache.set(src, promise)
  return promise
}

function parseBackgroundUrl(cssValue: string): {
  url: string | null
  repeat: boolean
  tileSize: number
} {
  const match = cssValue.match(/url\(["']?([^"')]+)["']?\)/i)
  const url = match?.[1] ?? null
  const repeat = /repeat(?!-x|-y)?/i.test(cssValue) && !/no-repeat/i.test(cssValue)
  const sizeMatch = cssValue.match(/\/\s*(\d+)px\s+(\d+)px/i)
  const tileSize = sizeMatch ? Number(sizeMatch[1]) : 400
  return { url, repeat, tileSize }
}

function detectVerticalContentCrop(img: HTMLImageElement): {
  sy: number
  sh: number
} {
  try {
    const sampleW = 64
    const sampleH = Math.max(1, Math.round((img.height / img.width) * sampleW))
    const probe = document.createElement('canvas')
    probe.width = sampleW
    probe.height = sampleH
    const pCtx = probe.getContext('2d')
    if (!pCtx) return { sy: 0, sh: img.height }

    pCtx.drawImage(img, 0, 0, sampleW, sampleH)
    const { data } = pCtx.getImageData(0, 0, sampleW, sampleH)

    const rowBrightness = (y: number) => {
      let sum = 0
      for (let x = 0; x < sampleW; x++) {
        const idx = (y * sampleW + x) * 4
        sum += data[idx] + data[idx + 1] + data[idx + 2]
      }
      return sum / (sampleW * 3)
    }

    let topRow = 0
    while (topRow < sampleH - 1 && rowBrightness(topRow) < 18) topRow++

    let bottomRow = sampleH - 1
    while (bottomRow > topRow && rowBrightness(bottomRow) < 18) bottomRow--

    const croppedSampleH = bottomRow - topRow + 1
    if (croppedSampleH < sampleH * 0.3 || croppedSampleH > sampleH * 0.92) {
      return { sy: 0, sh: img.height }
    }

    const scaleY = img.height / sampleH
    return {
      sy: Math.round(topRow * scaleY),
      sh: Math.round(croppedSampleH * scaleY),
    }
  } catch {
    return { sy: 0, sh: img.height }
  }
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const { sy, sh } = detectVerticalContentCrop(img)
  const sx = 0
  const sw = img.width

  const srcRatio = sw / sh
  const canvasRatio = width / height

  let drawWidth = width
  let drawHeight = height
  let offsetX = 0
  let offsetY = 0

  if (srcRatio > canvasRatio) {
    drawHeight = height
    drawWidth = height * srcRatio
    offsetX = (width - drawWidth) / 2
  } else {
    drawWidth = width
    drawHeight = width / srcRatio
    offsetY = (height - drawHeight) / 2
  }

  ctx.drawImage(img, sx, sy, sw, sh, offsetX, offsetY, drawWidth, drawHeight)
}

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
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

export async function drawShoutoutFrame(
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

  const cssBg = backgroundCss(options.background)
  const { url: bgUrl, repeat, tileSize } = parseBackgroundUrl(cssBg)
  if (bgUrl) {
    const bgImg = await loadImage(bgUrl)
    if (bgImg && bgImg.width > 0 && bgImg.height > 0) {
      const isSmallTile = repeat && tileSize > 0 && tileSize <= 256
      if (isSmallTile) {
        const scale = tileSize / bgImg.width
        const drawW = tileSize
        const drawH = bgImg.height * scale
        for (let y = 0; y < height; y += drawH) {
          for (let x = 0; x < width; x += drawW) {
            ctx.drawImage(bgImg, x, y, drawW, drawH)
          }
        }
      } else {
        drawCoverImage(ctx, bgImg, width, height)
      }
    }
  }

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

  const logoSrc = options.logoSrc ?? '/buzzboard_transparent.png'
  if (logoSrc) {
    const logoImg = await loadImage(logoSrc)
    if (logoImg && logoImg.width > 0 && logoImg.height > 0) {
     const maxLogoWidth = Math.round(width * 0.34)
      const maxLogoHeight = Math.round(height * 0.26)
      const ratio = Math.min(maxLogoWidth / logoImg.width, maxLogoHeight / logoImg.height)
      const logoW = Math.round(logoImg.width * ratio)
      const logoH = Math.round(logoImg.height * ratio)
      const padX = 28
      const padY = 28

      ctx.save()
      ctx.globalAlpha = 1
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)'
      ctx.shadowBlur = 14
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 3
      ctx.drawImage(logoImg, width - logoW - padX, height - logoH - padY, logoW, logoH)
      ctx.restore()
    }
  }
}

export const drawShoutoutCanvas = drawShoutoutFrame
