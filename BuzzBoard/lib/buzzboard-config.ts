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
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 320' preserveAspectRatio='xMidYMid slice'%3E%3Crect width='800' height='320' fill='%23ffffff'/%3E%3Cg fill='%23121212'%3E%3Cpath d='M12 24c-16-20 18-44 48-28 24 13 18 58-12 64-20 4-24-20-36-36z'/%3E%3Cpath d='M86 14c18-16 58-8 64 18 5 22-28 46-52 34-18-9-26-38-12-52z'/%3E%3Cpath d='M174 22c-12-22 28-38 54-20 22 15 10 56-18 54-22-2-24-18-36-34z'/%3E%3Cpath d='M256 12c20-16 64-6 68 22 4 24-32 46-56 32-18-10-26-40-12-54z'/%3E%3Cpath d='M352 20c-14-24 32-40 60-20 24 16 12 60-20 58-24-2-26-20-40-38z'/%3E%3Cpath d='M448 10c18-18 62-8 66 20 4 24-30 44-54 30-18-10-26-36-12-50z'/%3E%3Cpath d='M544 24c-12-22 30-36 56-18 22 15 10 54-18 52-22-2-26-18-38-34z'/%3E%3Cpath d='M634 12c18-16 60-6 64 20 4 24-28 44-52 30-18-10-24-36-12-50z'/%3E%3Cpath d='M718 22c-12-20 28-34 52-18 20 14 10 50-16 48-20-2-24-16-36-30z'/%3E%3Cpath d='M6 126c16-18 52-10 56 16 4 20-24 40-46 28-16-9-22-32-10-44z'/%3E%3Cpath d='M82 118c-16-24 30-42 58-22 24 16 14 62-18 60-24-2-26-20-40-38z'/%3E%3Cpath d='M172 112c20-20 68-10 72 22 4 26-34 50-60 36-20-11-28-42-12-58z'/%3E%3Cpath d='M274 124c-14-22 32-38 58-20 22 15 12 56-18 54-22-2-26-18-40-34z'/%3E%3Cpath d='M368 110c18-18 64-8 68 20 4 24-30 46-54 32-18-10-26-38-14-52z'/%3E%3Cpath d='M466 122c-16-24 34-40 62-20 24 16 12 60-20 58-24-2-28-20-42-38z'/%3E%3Cpath d='M564 114c18-18 62-8 66 20 4 24-30 44-54 30-18-10-26-36-12-50z'/%3E%3Cpath d='M658 124c-14-20 30-34 56-18 22 14 10 52-18 50-22-2-24-16-38-32z'/%3E%3Cpath d='M738 116c14-14 46-6 50 16 3 18-22 34-40 24-14-8-20-28-10-40z'/%3E%3Cpath d='M26 226c-18-22 26-40 54-22 22 15 12 56-18 54-22-2-24-16-36-32z'/%3E%3Cpath d='M114 214c18-20 64-10 68 20 4 24-32 46-56 32-18-10-26-38-12-52z'/%3E%3Cpath d='M214 224c-16-24 34-40 62-20 24 16 12 60-20 58-24-2-28-20-42-38z'/%3E%3Cpath d='M312 212c20-20 68-10 72 22 4 26-34 50-60 36-20-11-28-42-12-58z'/%3E%3Cpath d='M416 226c-14-22 30-36 56-18 22 15 10 54-18 52-22-2-24-18-38-34z'/%3E%3Cpath d='M506 214c18-18 62-8 66 20 4 24-30 44-54 30-18-10-26-36-12-50z'/%3E%3Cpath d='M602 224c-16-24 34-40 62-20 24 16 12 60-20 58-24-2-28-20-42-38z'/%3E%3Cpath d='M698 214c18-18 60-8 64 20 4 24-28 44-52 30-18-10-24-36-12-50z'/%3E%3Cpath d='M56 296c-12-16 22-28 42-16 16 10 8 40-14 38-16-2-18-12-28-22z'/%3E%3Cpath d='M152 292c14-14 48-6 52 16 3 18-22 34-40 24-14-8-20-28-12-40z'/%3E%3Cpath d='M254 296c-12-16 24-28 44-16 18 11 8 40-14 38-16-2-18-12-30-22z'/%3E%3Cpath d='M356 292c14-14 50-6 54 16 3 18-24 34-42 24-14-8-20-28-12-40z'/%3E%3Cpath d='M462 296c-12-16 22-28 42-16 16 10 8 40-14 38-16-2-18-12-28-22z'/%3E%3Cpath d='M558 292c14-14 48-6 52 16 3 18-22 34-40 24-14-8-20-28-12-40z'/%3E%3Cpath d='M662 296c-12-16 24-28 44-16 18 11 8 40-14 38-16-2-18-12-30-22z'/%3E%3Ccircle cx='66' cy='76' r='6'/%3E%3Ccircle cx='144' cy='72' r='3.5'/%3E%3Ccircle cx='226' cy='80' r='5'/%3E%3Ccircle cx='316' cy='74' r='3'/%3E%3Ccircle cx='408' cy='78' r='6.5'/%3E%3Ccircle cx='504' cy='72' r='4'/%3E%3Ccircle cx='598' cy='78' r='5.5'/%3E%3Ccircle cx='694' cy='74' r='3.5'/%3E%3Ccircle cx='772' cy='78' r='4.5'/%3E%3Ccircle cx='46' cy='174' r='4'/%3E%3Ccircle cx='134' cy='178' r='6'/%3E%3Ccircle cx='232' cy='172' r='3.5'/%3E%3Ccircle cx='328' cy='178' r='5'/%3E%3Ccircle cx='424' cy='172' r='4'/%3E%3Ccircle cx='522' cy='178' r='6'/%3E%3Ccircle cx='618' cy='172' r='3.5'/%3E%3Ccircle cx='712' cy='178' r='5'/%3E%3Ccircle cx='96' cy='262' r='5'/%3E%3Ccircle cx='182' cy='266' r='3.5'/%3E%3Ccircle cx='284' cy='260' r='6'/%3E%3Ccircle cx='382' cy='266' r='4'/%3E%3Ccircle cx='478' cy='260' r='5.5'/%3E%3Ccircle cx='574' cy='266' r='3'/%3E%3Ccircle cx='674' cy='260' r='5'/%3E%3Ccircle cx='758' cy='264' r='4'/%3E%3C/g%3E%3C/svg%3E")` }  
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
