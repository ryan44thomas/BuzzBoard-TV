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
  { id: 'cheetah-print', label: 'Cheetah Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2100 300' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3Cg id='r1'%3E%3Cpath d='M-11 -9 C-2 -15, 10 -12, 13 -4 C15 5, 7 13, -2 11 C-11 10, -16 0, -11 -9 Z' fill='%23c48543'/%3E%3Cpath d='M-22 -10 C-15 -25, 7 -26, 16 -14 C20 -9, 12 -4, 5 -9 C-2 -14, -11 -11, -13 -2 C-15 5, -26 0, -22 -10 Z' fill='%23111111'/%3E%3Cpath d='M11 -2 C22 2, 24 15, 11 22 C3 26, -5 20, 0 13 C5 8, 11 7, 9 0 C8 -4, 9 -4, 11 -2 Z' fill='%23111111'/%3E%3Cpath d='M-19 7 C-14 17, -2 22, -8 26 C-14 29, -26 20, -26 9 C-26 4, -22 2, -19 7 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r2'%3E%3Cpath d='M-9 -11 C2 -14, 13 -8, 11 4 C10 13, -2 15, -11 8 C-17 2, -15 -8, -9 -11 Z' fill='%23c48543'/%3E%3Cpath d='M-8 -22 C9 -26, 23 -14, 21 0 C19 8, 11 7, 9 -2 C8 -11, -2 -13, -9 -11 C-15 -9, -14 -20, -8 -22 Z' fill='%23111111'/%3E%3Cpath d='M-20 -7 C-26 5, -18 20, -4 22 C5 23, 7 14, -2 11 C-9 9, -13 0, -11 -7 C-11 -11, -18 -11, -20 -7 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r3'%3E%3Cpath d='M-11 -7 C-2 -14, 11 -11, 12 -2 C13 8, 4 14, -5 11 C-13 7, -14 -2, -11 -7 Z' fill='%23c48543'/%3E%3Cpath d='M-19 -8 C-13 -20, 4 -23, 11 -13 C14 -9, 7 -5, 2 -9 C-5 -13, -11 -8, -13 -2 C-14 4, -22 -2, -19 -8 Z' fill='%23111111'/%3E%3Cpath d='M13 -5 C22 0, 22 14, 11 18 C5 20, 2 13, 8 8 C13 4, 9 -2, 13 -5 Z' fill='%23111111'/%3E%3Cpath d='M-14 9 C-7 18, 5 20, 2 24 C-2 28, -17 23, -20 13 C-22 8, -17 7, -14 9 Z' fill='%23111111'/%3E%3C/g%3E%3Cpath id='b1' d='M-16 -9 C-5 -18, 13 -15, 17 -4 C20 8, 9 18, -4 15 C-15 13, -22 0, -16 -9 Z' fill='%23111111'/%3E%3Cpath id='b2' d='M-20 -6 C-8 -16, 13 -13, 18 -2 C21 9, 6 16, -6 12 C-16 9, -22 2, -20 -6 Z' fill='%23111111'/%3E%3Cpath id='s1' d='M-8 -5 C-2 -11, 8 -9, 9 -2 C11 6, 2 11, -5 9 C-11 6, -11 0, -8 -5 Z' fill='%23111111'/%3E%3C/defs%3E%3Crect width='2100' height='300' fill='%23f2bf7c'/%3E%3Cg%3E%3Cuse href='%23r1' transform='translate(24, 30) rotate(-22)'/%3E%3Cuse href='%23s1' transform='translate(64, 18) rotate(35)'/%3E%3Cuse href='%23r2' transform='translate(106, 44) rotate(138)'/%3E%3Cuse href='%23b1' transform='translate(148, 22) rotate(-40)'/%3E%3Cuse href='%23r3' transform='translate(192, 42) rotate(18)'/%3E%3Cuse href='%23s1' transform='translate(232, 20) rotate(82)'/%3E%3Cuse href='%23r1' transform='translate(274, 46) rotate(192)'/%3E%3Cuse href='%23b2' transform='translate(318, 24) rotate(-65)'/%3E%3Cuse href='%23r2' transform='translate(362, 40) rotate(42)'/%3E%3Cuse href='%23s1' transform='translate(402, 18) rotate(125)'/%3E%3Cuse href='%23r3' transform='translate(444, 44) rotate(-148)'/%3E%3Cuse href='%23b1' transform='translate(488, 26) rotate(24)'/%3E%3Cuse href='%23r1' transform='translate(532, 42) rotate(76)'/%3E%3Cuse href='%23s1' transform='translate(572, 20) rotate(-88)'/%3E%3Cuse href='%23r2' transform='translate(614, 44) rotate(205)'/%3E%3Cuse href='%23b2' transform='translate(658, 22) rotate(-18)'/%3E%3Cuse href='%23r3' transform='translate(702, 46) rotate(98)'/%3E%3Cuse href='%23s1' transform='translate(742, 18) rotate(-134)'/%3E%3Cuse href='%23r1' transform='translate(784, 40) rotate(14)'/%3E%3Cuse href='%23b1' transform='translate(828, 24) rotate(62)'/%3E%3Cuse href='%23r2' transform='translate(872, 44) rotate(-104)'/%3E%3Cuse href='%23s1' transform='translate(912, 20) rotate(48)'/%3E%3Cuse href='%23r3' transform='translate(956, 38) rotate(-32)'/%3E%3Cuse href='%23b2' transform='translate(1000, 22) rotate(84)'/%3E%3Cuse href='%23r1' transform='translate(1044, 44) rotate(-156)'/%3E%3Cuse href='%23s1' transform='translate(1084, 18) rotate(112)'/%3E%3Cuse href='%23r2' transform='translate(1126, 40) rotate
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2100 300' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3Cpath id='big' d='M-58 -24 C-34 -56, 22 -58, 52 -32 C76 -12, 66 28, 34 44 C4 58, -42 54, -60 28 C-72 10, -70 -8, -58 -24 Z'/%3E%3Cpath id='med' d='M-4 -44 C16 -46, 24 -14, 42 4 C58 20, 44 42, 18 36 C-8 30, -24 44, -42 28 C-56 14, -36 -6, -24 -24 C-16 -36, -14 -42, -4 -44 Z'/%3E%3Cpath id='sml' d='M-22 -12 C-8 -26, 16 -22, 24 -6 C32 10, 14 24, -4 22 C-18 20, -28 8, -26 -4 C-25 -8, -24 -10, -22 -12 Z'/%3E%3C/defs%3E%3Crect width='2100' height='300' fill='%23ffffff'/%3E%3Cg fill='%23121212'%3E%3Cuse href='%23big' transform='translate(55, 58) rotate(-14)'/%3E%3Cuse href='%23sml' transform='translate(148, 36) rotate(28)'/%3E%3Cuse href='%23med' transform='translate(242, 72) rotate(165)'/%3E%3Cuse href='%23big' transform='translate(378, 46) rotate(12)'/%3E%3Cuse href='%23sml' transform='translate(476, 84) rotate(-42)'/%3E%3Cuse href='%23med' transform='translate(568, 42) rotate(195)'/%3E%3Cuse href='%23sml' transform='translate(652, 68) rotate(75)'/%3E%3Cuse href='%23big' transform='translate(774, 54) rotate(172)'/%3E%3Cuse href='%23med' transform='translate(892, 40) rotate(-25)'/%3E%3Cuse href='%23sml' transform='translate(976, 78) rotate(120)'/%3E%3Cuse href='%23big' transform='translate(1108, 62) rotate(22)'/%3E%3Cuse href='%23sml' transform='translate(1214, 38) rotate(-65)'/%3E%3Cuse href='%23med' transform='translate(1312, 74) rotate(140)'/%3E%3Cuse href='%23big' transform='translate(1446, 48) rotate(-18)'/%3E%3Cuse href='%23sml' transform='translate(1548, 82) rotate(48)'/%3E%3Cuse href='%23med' transform='translate(1652, 44) rotate(210)'/%3E%3Cuse href='%23sml' transform='translate(1748, 68) rotate(-110)'/%3E%3Cuse href='%23big' transform='translate(1868, 52) rotate(32)'/%3E%3Cuse href='%23sml' transform='translate(1968, 80) rotate(-48)'/%3E%3Cuse href='%23med' transform='translate(2056, 46) rotate(128)'/%3E%3Cuse href='%23med' transform='translate(28, 212) rotate(135)'/%3E%3Cuse href='%23big' transform='translate(136, 224) rotate(-8)'/%3E%3Cuse href='%23sml' transform='translate(234, 196) rotate(52)'/%3E%3Cuse href='%23med' transform='translate(318, 238) rotate(190)'/%3E%3Cuse href='%23big' transform='translate(442, 206) rotate(155)'/%3E%3Cuse href='%23sml' transform='translate(544, 232) rotate(-30)'/%3E%3Cuse href='%23med' transform='translate(636, 198) rotate(88)'/%3E%3Cuse href='%23sml' transform='translate(718, 242) rotate(168)'/%3E%3Cuse href='%23big' transform='translate(838, 218) rotate(-22)'/%3E%3Cuse href='%23med' transform='translate(946, 204) rotate(112)'/%3E%3Cuse href='%23sml' transform='translate(1038, 238) rotate(-55)'/%3E%3Cuse href='%23big' transform='translate(1168, 214) rotate(184)'/%3E%3Cuse href='%23sml' transform='translate(1268, 198) rotate(34)'/%3E%3Cuse href='%23med' transform='translate(1368, 236) rotate(-145)'/%3E%3Cuse href='%23big' transform='translate(1504, 212) rotate(16)'/%3E%3Cuse href='%23sml' transform='translate(1604, 196) rotate(96)'/%3E%3Cuse href='%23med' transform='translate(1702, 234) rotate(-78)'/%3E%3Cuse href='%23sml' transform='translate(1786, 204) rotate(150)'/%3E%3Cuse href='%23big' transform='translate(1902, 222) rotate(-34)'/%3E%3Cuse href='%23med' transform='translate(2016, 202) rotate(72)'/%3E%3Cuse href='%23sml' transform='translate(2084, 242) rotate(-15)'/%3E%3C/g%3E%3C/svg%3E")` },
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
