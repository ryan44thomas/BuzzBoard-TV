export type TierId = 'standard' | 'hype' | 'pizazz'
export type StudioOption = { id: string; label: string; tier: TierId; fontFamily?: string; background?: string }

export const tierRank: Record<TierId, number> = { standard: 0, hype: 1, pizazz: 2 }
export const tierPrice: Record<TierId, number> = { standard: 1.99, hype: 2.99, pizazz: 4.99 }
export const tierLabel: Record<TierId, string> = { standard: 'Standard', hype: 'Hype', pizazz: 'Pizazz' }

export const fonts: StudioOption[] = [
  { id: 'inter', label: 'Inter Bold', tier: 'standard', fontFamily: 'Inter' },
  { id: 'space-grotesk', label: 'Space Grotesk', tier: 'hype', fontFamily: 'Space Grotesk' },
  { id: 'outfit', label: 'Outfit', tier: 'hype', fontFamily: 'Outfit' },
  { id: 'bebas-neue', label: 'Bebas Neue', tier: 'hype', fontFamily: 'Bebas Neue' },
  { id: 'press-start-2p', label: 'Press Start 2P', tier: 'hype', fontFamily: 'Press Start 2P' },
  { id: 'syne', label: 'Syne', tier: 'pizazz', fontFamily: 'Syne' },
  { id: 'anton', label: 'Anton', tier: 'pizazz', fontFamily: 'Anton' },
  { id: 'righteous', label: 'Righteous', tier: 'pizazz', fontFamily: 'Righteous' },
  { id: 'orbitron', label: 'Orbitron', tier: 'pizazz', fontFamily: 'Orbitron' },
  { id: 'monoton', label: 'Monoton', tier: 'pizazz', fontFamily: 'Monoton' },
  { id: 'pacifico', label: 'Pacifico', tier: 'pizazz', fontFamily: 'Pacifico' },
  { id: 'permanent-marker', label: 'Permanent Marker', tier: 'pizazz', fontFamily: 'Permanent Marker' },
  { id: 'cinzel', label: 'Cinzel', tier: 'pizazz', fontFamily: 'Cinzel' },
  { id: 'oswald', label: 'Oswald', tier: 'pizazz', fontFamily: 'Oswald' },
  { id: 'bungee', label: 'Bungee', tier: 'pizazz', fontFamily: 'Bungee' },
]

export const solidBackgrounds: StudioOption[] = [
  { id: 'white', label: 'White', tier: 'standard', background: '#FFFFFF' },
  { id: 'black', label: 'Black', tier: 'standard', background: '#090B12' },
  { id: 'red', label: 'Red', tier: 'standard', background: '#C7293F' },
  { id: 'blue', label: 'Blue', tier: 'standard', background: '#2457C5' },
  { id: 'purple', label: 'Purple', tier: 'standard', background: '#713CC8' },
  { id: 'gold', label: 'Gold', tier: 'standard', background: '#C9971A' },
  { id: 'emerald', label: 'Emerald', tier: 'standard', background: '#147A57' },
  { id: 'hot-pink', label: 'Hot Pink', tier: 'standard', background: '#C82368' },
]

export const gradientBackgrounds: StudioOption[] = [
  { id: 'black-gradient', label: 'Black Gradient', tier: 'hype', background: 'linear-gradient(135deg, #080A10, #313747)' },
  { id: 'red-gradient', label: 'Red Gradient', tier: 'hype', background: 'linear-gradient(135deg, #571321, #F04452)' },
  { id: 'blue-gradient', label: 'Blue Gradient', tier: 'hype', background: 'linear-gradient(135deg, #101C55, #338CE4)' },
  { id: 'purple-gradient', label: 'Purple Gradient', tier: 'hype', background: 'linear-gradient(135deg, #321453, #A44EE5)' },
  { id: 'green-gradient', label: 'Green Gradient', tier: 'hype', background: 'linear-gradient(135deg, #073D37, #20B87B)' },
  { id: 'sunset-gradient', label: 'Sunset Gradient', tier: 'hype', background: 'linear-gradient(135deg, #6A1B4D, #F57C36)' },
  { id: 'cyber-gradient', label: 'Cyber Gradient', tier: 'hype', background: 'linear-gradient(135deg, #09254A, #D6287C)' },
]

export const pizazzBackgrounds: StudioOption[] = [
  { id: 'cheetah-print', label: 'Cheetah Print', tier: 'pizazz', background: 'radial-gradient(ellipse at 65% 24%, rgba(216,229,233,.34), transparent 33%), linear-gradient(135deg, #203C4B, #607F87 53%, #263E56)' },
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `radial-gradient(ellipse at center, rgba(10,14,28,.32) 0%, rgba(10,14,28,.08) 65%, transparent 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 320' preserveAspectRatio='xMidYMid slice'%3E%3Crect width='800' height='320' fill='%23ffffff'/%3E%3Cg fill='%23121212'%3E%3Cpath d='M36 42c-18-24 22-48 56-30 28 15 18 66-14 72-24 5-28-24-42-42z'/%3E%3Cpath d='M188 26c16-22 64-18 76 12 10 25-24 58-54 48-22-7-36-40-22-60z'/%3E%3Cpath d='M360 36c-14-28 34-44 64-24 26 17 12 68-22 66-28-2-30-22-42-42z'/%3E%3Cpath d='M542 22c20-20 68-10 74 22 5 28-34 54-60 40-20-11-30-46-14-62z'/%3E%3Cpath d='M692 44c-12-26 36-42 66-22 24 16 14 66-20 64-26-2-32-20-46-42z'/%3E%3Cpath d='M24 188c-22-24 24-56 58-38 30 16 20 74-16 78-26 3-26-22-42-40z'/%3E%3Cpath d='M154 176c18-26 70-20 82 14 10 28-28 64-60 52-24-9-38-44-22-66z'/%3E%3Cpath d='M312 194c-16-26 32-46 62-26 26 17 16 72-18 70-28-2-30-24-44-44z'/%3E%3Cpath d='M494 178c20-24 72-14 78 20 5 30-36 60-64 44-22-12-32-44-14-64z'/%3E%3Cpath d='M648 192c-14-28 36-46 68-26 26 16 14 72-20 70-28-2-34-22-48-44z'/%3E%3Cpath d='M74 288c-16-22 28-40 56-22 24 15 12 58-20 56-24-2-24-18-36-34z'/%3E%3Cpath d='M238 284c16-20 60-14 68 14 8 24-26 52-52 42-18-7-28-40-16-56z'/%3E%3Cpath d='M416 286c-14-22 30-40 58-22 24 15 14 58-20 56-24-2-26-18-38-34z'/%3E%3Cpath d='M586 282c16-20 62-14 70 14 8 24-26 52-54 42-20-7-28-40-16-56z'/%3E%3C/g%3E%3C/svg%3E")` },  { id: 'pink-zebra', label: 'Pink Zebra', tier: 'pizazz', background: 'radial-gradient(ellipse at 75% 15%, rgba(255,205,116,.4), transparent 24%), linear-gradient(145deg, #10253B, #326079 54%, #142232)' },
  { id: 'champagne-night', label: 'Champagne Night', tier: 'pizazz', background: 'radial-gradient(ellipse at 50% 12%, rgba(255,229,154,.45), transparent 35%), linear-gradient(135deg, #1A1226, #5E3B2C 55%, #24152E)' },
  { id: 'birthday', label: 'Birthday', tier: 'pizazz', background: 'radial-gradient(ellipse at 24% 20%, rgba(255,211,107,.44), transparent 26%), linear-gradient(135deg, #7A2E71, #D14A78 52%, #542E79)' },
  { id: 'anniversary', label: 'Anniversary', tier: 'pizazz', background: 'radial-gradient(ellipse at 18% 14%, rgba(255,239,204,.52), transparent 38%), linear-gradient(135deg, #6E355E, #D38EAC 54%, #7E547E)' },
  { id: 'neon-sunset', label: 'Neon Sunset', tier: 'pizazz', background: 'radial-gradient(ellipse at 50% 42%, rgba(253,224,71,.55), transparent 34%), linear-gradient(180deg, #1e1b4b 0%, #701a75 48%, #db2777 72%, #0f172a 100%)' },
  { id: 'vip', label: 'VIP', tier: 'pizazz', background: 'radial-gradient(ellipse at 50% 0%, rgba(255,217,125,.48), transparent 38%), linear-gradient(135deg, #211527, #75501F 55%, #382121)' },
  { id: 'rainbow', label: 'Rainbow', tier: 'pizazz', background: 'linear-gradient(90deg, #e40303 0%, #ff8c00 20%, #ffed00 40%, #008026 60%, #24408e 80%, #732982 100%)' },
  { id: 'stadium', label: 'Stadium', tier: 'pizazz', background: 'radial-gradient(ellipse at 50% 8%, rgba(255,255,255,.34), transparent 32%), linear-gradient(145deg, #0B203D, #145B75 55%, #122D43)' },
  { id: 'space', label: 'Space', tier: 'pizazz', background: 'radial-gradient(ellipse at 25% 12%, rgba(121,107,236,.5), transparent 31%), linear-gradient(145deg, #10152D, #3A2868 54%, #141A36)' },
  { id: 'comic-book', label: 'Comic Book', tier: 'pizazz', background: 'radial-gradient(ellipse at 30% 22%, rgba(255,219,66,.48), transparent 30%), linear-gradient(135deg, #14326A, #C33D4C 55%, #39215F)' },
]

export const backgrounds = [...solidBackgrounds, ...gradientBackgrounds, ...pizazzBackgrounds]
export const textColors = [
  { id: '#FFFFFF', label: 'White', tier: 'hype' as const },
  { id: '#FFE59A', label: 'Champagne', tier: 'pizazz' as const },
]

export const effects: StudioOption[] = [
  { id: 'static', label: 'Static', tier: 'standard' },
  { id: 'fireworks', label: 'Fireworks', tier: 'pizazz' },
  { id: 'confetti', label: 'Confetti', tier: 'pizazz' },
  { id: 'zoom-slam', label: 'Zoom Slam', tier: 'pizazz' },
  { id: 'spotlight-sweep', label: 'Spotlight Sweep', tier: 'pizazz' },
  { id: 'heartbeat-bounce', label: 'Heartbeat Bounce', tier: 'pizazz' },
  { id: 'neon-pulse', label: 'Neon Pulse', tier: 'pizazz' },
  { id: 'star-shower', label: 'Star Shower', tier: 'pizazz' },
  { id: 'flames', label: 'Flames', tier: 'pizazz' },
  { id: 'disco-flash', label: 'Disco Flash', tier: 'pizazz' },
]

export const borders: StudioOption[] = [
  { id: 'none', label: 'No Border', tier: 'standard' },
  { id: 'neon-cyan-glow', label: 'Neon Cyan Glow', tier: 'hype' },
  { id: 'hot-magenta-pulse', label: 'Hot Magenta Pulse', tier: 'hype' },
  { id: 'vegas-bulbs', label: 'Vegas Bulbs', tier: 'pizazz' },
  { id: 'synthwave-dual-glow', label: 'Synthwave Dual Glow', tier: 'pizazz' },
  { id: 'fire-edge', label: 'Fire Edge', tier: 'pizazz' },
  { id: 'spotlight-frame', label: 'Spotlight Frame', tier: 'pizazz' },
  { id: 'wavy', label: 'Wavy', tier: 'pizazz' },
  { id: 'chrome-bevel', label: 'Chrome Bevel', tier: 'pizazz' },
  { id: 'double-gold-marquee', label: 'Double Gold Marquee', tier: 'pizazz' },
  { id: 'double-color-marquee', label: 'Double Color Marquee', tier: 'pizazz' },
  { id: 'roses', label: 'Roses', tier: 'pizazz' },
  { id: 'sunflowers', label: 'Sunflowers', tier: 'pizazz' },
  { id: 'birthday-cakes', label: 'Birthday Cakes', tier: 'pizazz' },
  { id: 'martini-glasses', label: 'Martini Glasses', tier: 'pizazz' },
  { id: 'hearts', label: 'Hearts', tier: 'pizazz' },
]

export const animationById = Object.fromEntries(effects.map((item) => [item.id, item])) as Record<string, StudioOption>
export const timeOptions = [
  { seconds: 30, label: '30 Seconds', note: 'Included', extra: 0 },
  { seconds: 60, label: '1 Minute', note: '+$1.00', extra: 1 },
  { seconds: 90, label: '90 Seconds', note: '+$2.00', extra: 2 },
]

export const tierForOption = (id: string, options: StudioOption[]) => options.find((option) => option.id === id)?.tier
export const isHexColor = (value: string) => /^#[0-9A-Fa-f]{6}$/.test(value)
export const getBorderId = (value: string) => value.startsWith('double-color-marquee:') ? 'double-color-marquee' : value
export const getBorderColor = (value: string) => value.startsWith('double-color-marquee:') && isHexColor(value.slice('double-color-marquee:'.length)) ? value.slice('double-color-marquee:'.length) : '#C447D8'

export function backgroundCss(value: string) {
  if (isHexColor(value)) return value
  if (value.startsWith('custom:') && isHexColor(value.slice(7))) return value.slice(7)
  if (value.startsWith('gradient:')) {
    const [, first, second] = value.split(':')
    if (isHexColor(first ?? '') && isHexColor(second ?? '')) return `linear-gradient(135deg, ${first}, ${second})`
  }
  return backgrounds.find((option) => option.id === value)?.background ?? solidBackgrounds[1].background!
}

export function backgroundColors(value: string): [string, string] {
  if (isHexColor(value)) return [value, value]
  if (value.startsWith('custom:') && isHexColor(value.slice(7))) return [value.slice(7), value.slice(7)]
  if (value.startsWith('gradient:')) {
    const [, first, second] = value.split(':')
    if (isHexColor(first ?? '') && isHexColor(second ?? '')) return [first, second]
  }
  const match = backgroundCss(value).match(/#[0-9A-Fa-f]{6}/g)
  return match?.length ? [match[0], match[match.length - 1]] : ['#090B12', '#313747']
}

export function textColorForBackground(value: string) {
  const [first, second] = backgroundColors(value)
  const average = [first, second].map((hex) => {
    const channels = hex.slice(1).match(/.{2}/g)!.map((channel) => Number.parseInt(channel, 16) / 255)
    const luminance = channels.map((channel) => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    return 0.2126 * luminance[0] + 0.7152 * luminance[1] + 0.0722 * luminance[2]
  }).reduce((sum, value) => sum + value, 0) / 2
  return average > 0.46 ? '#11131A' : '#FFFFFF'
}

export const fontNameForId = (id: string) => fonts.find((font) => font.id === id)?.fontFamily ?? 'Inter'
export const defaultTierStyle = (tier: TierId) => ({
  font: tier === 'standard' ? 'inter' : tier === 'hype' ? 'space-grotesk' : 'orbitron',
  background: tier === 'standard' ? 'black' : tier === 'hype' ? 'blue-gradient' : 'space',
  textColor: '#FFFFFF',
})
