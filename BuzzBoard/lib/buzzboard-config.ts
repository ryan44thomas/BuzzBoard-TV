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
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1800 280' preserveAspectRatio='xMidYMid slice'%3E%3Crect width='1800' height='280' fill='%23ffffff'/%3E%3Cg fill='%23121212'%3E%3Cpath d='M18 32 C46 8, 96 14, 108 52 C118 86, 82 118, 44 108 C14 100, -4 52, 18 32 Z'/%3E%3Cpath d='M146 18 C178 4, 214 26, 202 62 C190 94, 148 92, 138 60 C130 36, 130 24, 146 18 Z'/%3E%3Cpath d='M254 28 C294 -4, 368 -2, 382 42 C394 82, 358 116, 314 108 C276 102, 266 124, 242 104 C218 84, 224 52, 254 28 Z'/%3E%3Cpath d='M428 16 C456 6, 484 32, 474 66 C464 96, 426 92, 418 60 C412 36, 414 22, 428 16 Z'/%3E%3Cpath d='M526 24 C568 -8, 636 2, 646 46 C656 88, 616 118, 576 108 C542 100, 526 122, 508 100 C490 78, 496 48, 526 24 Z'/%3E%3Cpath d='M698 20 C728 8, 758 34, 746 68 C734 98, 696 92, 688 60 C682 36, 684 26, 698 20 Z'/%3E%3Cpath d='M796 30 C842 -2, 916 6, 926 48 C936 88, 892 118, 850 106 C814 96, 798 118, 780 96 C762 74, 766 50, 796 30 Z'/%3E%3Cpath d='M984 18 C1014 8, 1042 34, 1032 68 C1022 98, 984 92, 976 60 C970 36, 972 24, 984 18 Z'/%3E%3Cpath d='M1086 26 C1128 -6, 1198 2, 1208 46 C1218 88, 1176 118, 1136 108 C1102 100, 1086 122, 1068 100 C1050 78, 1056 48, 1086 26 Z'/%3E%3Cpath d='M1264 20 C1292 10, 1320 36, 1310 68 C1300 98, 1264 92, 1256 60 C1250 36, 1252 26, 1264 20 Z'/%3E%3Cpath d='M1362 28 C1408 -4, 1482 4, 1492 48 C1502 88, 1458 118, 1416 106 C1380 96, 1364 118, 1346 96 C1328 74, 1332 48, 1362 28 Z'/%3E%3Cpath d='M1548 18 C1578 8, 1606 34, 1596 68 C1586 98, 1548 92, 1540 60 C1534 36, 1536 24, 1548 18 Z'/%3E%3Cpath d='M1648 26 C1690 -6, 1758 2, 1768 46 C1778 88, 1736 118, 1696 108 C1662 100, 1646 122, 1628 100 C1610 78, 1616 48, 1648 26 Z'/%3E%3Cpath d='M68 152 C102 124, 156 132, 166 172 C176 212, 136 244, 96 234 C62 226, 46 246, 32 224 C18 202, 36 178, 68 152 Z'/%3E%3Cpath d='M214 156 C242 146, 268 172, 258 206 C248 236, 212 232, 204 200 C198 176, 200 162, 214 156 Z'/%3E%3Cpath d='M324 148 C368 118, 442 128, 452 172 C462 214, 416 244, 374 232 C338 222, 322 244, 304 222 C286 200, 292 170, 324 148 Z'/%3E%3Cpath d='M504 156 C532 146, 558 172, 548 206 C538 236, 502 232, 494 200 C488 176, 490 162, 504 156 Z'/%3E%3Cpath d='M606 152 C648 122, 718 130, 728 172 C738 214, 696 244, 656 234 C622 226, 606 246, 588 224 C570 202, 574 176, 606 152 Z'/%3E%3Cpath d='M782 158 C810 148, 836 174, 826 208 C816 238, 780 234, 772 202 C766 178, 768 164, 782 158 Z'/%3E%3Cpath d='M884 148 C928 118, 1002 128, 1012 172 C1022 214, 976 244, 934 232 C898 222, 882 244, 864 222 C846 200, 852 170, 884 148 Z'/%3E%3Cpath d='M1066 156 C1094 146, 1120 172, 1110 206 C1100 236, 1064 232, 1056 200 C1050 176, 1052 162, 1066 156 Z'/%3E%3Cpath d='M1168 152 C1210 122, 1280 130, 1290 172 C1300 214, 1258 244, 1218 234 C1184 226, 1168 246, 1150 224 C1132 202, 1136 176, 1168 152 Z'/%3E%3Cpath d='M1346 158 C1374 148, 1400 174, 1390 208 C1380 238, 1344 234, 1336 202 C1330 178, 1332 164, 1346 158 Z'/%3E%3Cpath d='M1448 148 C1492 118, 1566 128, 1576 172 C1586 214, 1540 244, 1498 232 C1462 222, 1446 244, 1428 222 C1410 200, 1416 170, 1448 148 Z'/%3E%3Cpath d='M1628 156 C1656 146, 1682 172, 1672 206 C1662 236, 1626 232, 1618 200 C1612 176, 1614 162, 1628 156 Z'/%3E%3Cpath d='M1728 152 C1762 128, 1812 138, 1818 176 C1824 214, 1786 242, 1748 232 C1718 224, 1702 170, 1728 152 Z'/%3E%3C/g%3E%3C/svg%3E")` },  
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
