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
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 320' preserveAspectRatio='xMidYMid slice'%3E%3Crect width='800' height='320' fill='%23ffffff'/%3E%3Cg fill='%23121212'%3E%3Cpath d='M18 14c12-10 28 8 20 26-7 16-28 16-32 0-3-11 2-18 12-26z'/%3E%3Cpath d='M84 8c18-12 42 4 38 24-3 17-22 24-36 16-12-7-16-28-2-40z'/%3E%3Cpath d='M168 12c14-14 48-12 56 8 7 18-14 36-38 32-18-3-30-24-18-40z'/%3E%3Cpath d='M254 10c14-10 34 6 28 24-5 15-24 18-34 6-8-9-6-20 6-30z'/%3E%3Cpath d='M338 14c16-14 38-8 42 8 3 12-10 18-12 30-2 12-22 14-32 4-10-10 8-22-8-34-6-4-4-8 10-8z'/%3E%3Cpath d='M426 12c14-12 34 4 28 22-5 15-22 20-32 8-8-10-8-18 4-30z'/%3E%3Cpath d='M504 10c18-12 48-6 52 12 3 14-14 20-16 32-2 12-24 14-34 2-10-12 10-22-10-34-6-4-4-6 8-12z'/%3E%3Cpath d='M598 10c14-10 34 6 28 24-5 15-24 18-34 6-8-9-6-20 6-30z'/%3E%3Cpath d='M676 12c16-14 44-8 48 8 3 12-12 18-14 30-2 12-24 14-34 2-10-12 10-22-8-34-6-4-4-6 8-6z'/%3E%3Cpath d='M756 14c14-10 32 6 26 22-5 14-22 18-30 6-7-9-5-18 4-28z'/%3E%3Cpath d='M12 92c14-8 32 10 24 28-7 16-24 16-28 0-3-11-6-20 4-28z'/%3E%3Cpath d='M72 86c16-14 48-16 56 4 7 18-12 36-34 34-18-2-36-22-22-38z'/%3E%3Cpath d='M158 84c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M224 94c16-12 36 6 28 24-7 15-26 16-34 2-6-11-6-16 6-26z'/%3E%3Cpath d='M292 86c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M364 90c16-14 42-8 44 8 2 12-12 18-12 30 0 12-22 14-32 2-10-12 10-22-8-34-6-4-4-4 8-6z'/%3E%3Cpath d='M456 88c12-8 28 8 22 24-5 14-20 16-28 4-6-9-4-20 6-28z'/%3E%3Cpath d='M514 86c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M582 92c16-12 36 6 28 24-7 15-26 16-34 2-6-11-6-16 6-26z'/%3E%3Cpath d='M654 84c18-12 52-10 60 10 7 18-14 38-38 34-20-3-36-28-22-44z'/%3E%3Cpath d='M746 88c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M22 162c16-12 38 8 30 28-7 18-28 18-34 2-4-12-8-20 4-30z'/%3E%3Cpath d='M104 156c12-8 28 8 22 24-5 14-20 16-28 4-6-9-4-20 6-28z'/%3E%3Cpath d='M162 152c16-14 38-6 40 10 2 14-10 22-8 36 2 14-18 20-30 10-12-10 10-26-10-38-6-4-4-12 8-22z'/%3E%3Cpath d='M246 164c14-12 34 6 26 24-7 15-24 16-32 4-6-9-6-18 6-28z'/%3E%3Cpath d='M316 154c16-14 42-8 44 8 2 12-12 18-12 30 0 12-22 14-32 2-10-12 10-22-8-34-6-4-4-4 8-6z'/%3E%3Cpath d='M404 160c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M472 154c14-12 34 6 26 24-7 15-24 16-32 4-6-9-6-18 6-28z'/%3E%3Cpath d='M534 156c18-14 48-8 52 10 3 14-14 20-16 32-2 12-24 14-34 2-10-12 10-22-10-34-6-4-4-4 8-10z'/%3E%3Cpath d='M628 162c12-8 28 8 22 24-5 14-20 16-28 4-6-9-4-20 6-28z'/%3E%3Cpath d='M686 152c16-14 38-6 40 10 2 14-10 22-8 36 2 14-18 20-30 10-12-10 10-26-10-38-6-4-4-12 8-22z'/%3E%3Cpath d='M758 160c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M18 238c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M84 232c16-14 42-8 44 8 2 12-12 18-12 30 0 12-22 14-32 2-10-12 10-22-8-34-6-4-4-4 8-6z'/%3E%3Cpath d='M176 238c12-8 28 8 22 24-5 14-20 16-28 4-6-9-4-20 6-28z'/%3E%3Cpath d='M234 232c16-14 42-8 44 8 2 12-12 18-12 30 0 12-22 14-32 2-10-12 10-22-8-34-6-4-4-4 8-6z'/%3E%3Cpath d='M324 236c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M406 228c18-14 52-10 58 10 5 18-16 38-40 34-18-3-32-28-18-44z'/%3E%3Cpath d='M504 236c12-8 28 8 22 24-5 14-20 16-28 4-6-9-4-20 6-28z'/%3E%3Cpath d='M564 232c16-14 38-6 40 10 2 14-10 22-8 36 2 14-18 20-30 10-12-10 10-26-10-38-6-4-4-12 8-22z'/%3E%3Cpath d='M652 238c14-10 32 8 24 26-7 16-24 18-32 4-7-11-4-20 8-30z'/%3E%3Cpath d='M722 232c16-14 42-8 44 8 2 12-12 18-12 30 0 12-22 14-32 2-10-12 10-22-8-34-6-4-4-4 8-6z'/%3E%3Cpath d='M54 294c14-8 32 6 24 20-6 11-22 12-28 2-4-7-4-16 4-22z'/%3E%3Cpath d='M138 292c18-12 48-8 52 8 3 12-16 20-38 18-16-2-26-16-14-26z'/%3E%3Cpath d='M244 294c12-8 28 6 22 20-5 11-20 12-26 2-4-7-4-16 4-22z'/%3E%3Cpath d='M328 292c16-12 42-8 46 8 3 12-14 20-34 18-14-2-24-16-12-26z'/%3E%3Cpath d='M436 294c14-8 32 6 24 20-6 11-22 12-28 2-4-7-4-16 4-22z'/%3E%3Cpath d='M522 292c18-12 48-8 52 8 3 12-16 20-38 18-16-2-26-16-14-26z'/%3E%3Cpath d='M628 294c12-8 28 6 22 20-5 11-20 12-26 2-4-7-4-16 4-22z'/%3E%3Cpath d='M712 292c16-12 42-8 46 8 3 12-14 20-34 18-14-2-24-16-12-26z'/%3E%3C/g%3E%3C/svg%3E")`},  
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
