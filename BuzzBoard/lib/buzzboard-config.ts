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
  { id: 'cheetah-print', label: 'Cheetah Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2100 300' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3Cg id='r1'%3E%3Cpath d='M-18 -14 C-4 -24, 16 -20, 20 -6 C24 8, 12 20, -4 18 C-18 16, -26 0, -18 -14 Z' fill='%23c88e4b'/%3E%3Cpath d='M-34 -16 C-24 -38, 10 -40, 24 -22 C30 -14, 18 -6, 8 -14 C-2 -22, -16 -18, -20 -4 C-24 8, -40 0, -34 -16 Z' fill='%23111111'/%3E%3Cpath d='M18 -4 C34 2, 38 24, 18 34 C4 40, -8 30, 0 20 C8 12, 18 10, 14 0 C12 -6, 14 -6, 18 -4 Z' fill='%23111111'/%3E%3Cpath d='M-30 10 C-22 26, -4 34, -12 40 C-22 44, -40 30, -40 14 C-40 6, -34 4, -30 10 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r2'%3E%3Cpath d='M-14 -16 C4 -22, 20 -12, 18 6 C16 20, -4 24, -16 12 C-26 2, -24 -12, -14 -16 Z' fill='%23c88e4b'/%3E%3Cpath d='M-12 -34 C14 -40, 36 -22, 32 0 C30 12, 16 10, 14 -2 C12 -16, -2 -20, -14 -16 C-24 -14, -22 -32, -12 -34 Z' fill='%23111111'/%3E%3Cpath d='M-32 -10 C-40 8, -28 32, -6 34 C8 36, 10 22, -2 18 C-14 14, -20 0, -18 -10 C-16 -18, -28 -18, -32 -10 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r3'%3E%3Cpath d='M-16 -10 C-4 -22, 16 -18, 18 -2 C20 12, 6 22, -8 16 C-20 10, -22 -2, -16 -10 Z' fill='%23c88e4b'/%3E%3Cpath d='M-30 -12 C-20 -32, 6 -36, 16 -20 C22 -14, 10 -8, 2 -14 C-8 -20, -18 -12, -20 -2 C-22 6, -34 -2, -30 -12 Z' fill='%23111111'/%3E%3Cpath d='M20 -8 C34 0, 34 22, 18 28 C8 32, 2 20, 12 12 C20 6, 14 -4, 20 -8 Z' fill='%23111111'/%3E%3Cpath d='M-22 14 C-10 28, 8 30, 4 38 C-2 44, -26 36, -32 20 C-34 12, -26 10, -22 14 Z' fill='%23111111'/%3E%3C/g%3E%3Cpath id='b1' d='M-22 -14 C-8 -28, 18 -24, 24 -6 C30 12, 14 28, -6 24 C-22 20, -32 0, -22 -14 Z' fill='%23111111'/%3E%3Cpath id='s1' d='M-12 -8 C-2 -18, 12 -14, 14 -2 C16 10, 4 18, -8 14 C-18 10, -18 0, -12 -8 Z' fill='%23111111'/%3E%3C/defs%3E%3Crect width='2100' height='300' fill='%23f2bf7c'/%3E%3Cg%3E%3Cuse href='%23r1' transform='translate(46, 54) rotate(-22)'/%3E%3Cuse href='%23s1' transform='translate(128, 32) rotate(35)'/%3E%3Cuse href='%23r2' transform='translate(212, 74) rotate(138)'/%3E%3Cuse href='%23b1' transform='translate(304, 42) rotate(-40)'/%3E%3Cuse href='%23r3' transform='translate(402, 68) rotate(18)'/%3E%3Cuse href='%23s1' transform='translate(486, 36) rotate(82)'/%3E%3Cuse href='%23r1' transform='translate(572, 78) rotate(192)'/%3E%3Cuse href='%23b1' transform='translate(668, 44) rotate(-65)'/%3E%3Cuse href='%23r2' transform='translate(764, 66) rotate(42)'/%3E%3Cuse href='%23s1' transform='translate(848, 34) rotate(125)'/%3E%3Cuse href='%23r3' transform='translate(936, 76) rotate(-148)'/%3E%3Cuse href='%23b1' transform='translate(1032, 46) rotate(24)'/%3E%3Cuse href='%23r1' transform='translate(1128, 72) rotate(76)'/%3E%3Cuse href='%23s1' transform='translate(1214, 38) rotate(-88)'/%3E%3Cuse href='%23r2' transform='translate(1302, 68) rotate(205)'/%3E%3Cuse href='%23b1' transform='translate(1396, 42) rotate(-18)'/%3E%3Cuse href='%23r3' transform='translate(1492, 74) rotate(98)'/%3E%3Cuse href='%23s1' transform='translate(1578, 36) rotate(-134)'/%3E%3Cuse href='%23r1' transform='translate(1668, 66) rotate(14)'/%3E%3Cuse href='%23b1' transform='translate(1764, 44) rotate(62)'/%3E%3Cuse href='%23r2' transform='translate(1858, 76) rotate(-104)'/%3E%3Cuse href='%23s1' transform='translate(1944, 38) rotate(48)'/%3E%3Cuse href='%23r3' transform='translate(2038, 64) rotate(-32)'/%3E%3Cuse href='%23b1' transform='translate(38, 214) rotate(52)'/%3E%3Cuse href='%23r2' transform='translate(134, 226) rotate(-30)'/%3E%3Cuse href='%23s1' transform='translate(218, 192) rotate(114)'/%3E%3Cuse href='%23r3' transform='translate(306, 232) rotate(174)'/%3E%3Cuse href='%23b1' transform='translate(402, 198) rotate(-58)'/%3E%3Cuse href='%23r1' transform='translate(498, 224) rotate(28)'/%3E%3Cuse href='%23s1' transform='translate(584, 246) rotate(152)'/%3E%3Cuse href='%23r2' transform='translate(674, 206) rotate(-116)'/%3E%3Cuse href='%23b1' transform='translate(768, 234) rotate(20)'/%3E%3Cuse href='%23r3' transform='translate(864, 212) rotate(88)'/%3E%3Cuse href='%23s1' transform='translate(948, 188) rotate(-46)'/%3E%3Cuse href='%23r1' transform='translate(1038, 228) rotate(168)'/%3E%3Cuse href='%23b1' transform='translate(1134, 202) rotate(-22)'/%3E%3Cuse href='%23r2' transform='translate(1228, 234) rotate(56)'/%3E%3Cuse href='%23s1' transform='translate(1314, 194) rotate(136)'/%3E%3Cuse href='%23r3' transform='translate(1406, 224) rotate(-72)'/%3E%3Cuse href='%23b1' transform='translate(1502, 242) rotate(30)'/%3E%3Cuse href='%23r1' transform='translate(1596, 204) rotate(-150)'/%3E%3Cuse href='%23s1' transform='translate(1682, 238) rotate(94)'/%3E%3Cuse href='%23r2' transform='translate(1774, 214) rotate(-42)'/%3E%3Cuse href='%23b1' transform='translate(1868, 236) rotate(124)'/%3E%3Cuse href='%23r3' transform='translate(1964, 202) rotate(-84)'/%3E%3Cuse href='%23s1' transform='translate(2054, 234) rotate(40)'/%3E%3C/g%3E%3C/svg%3E")` },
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
