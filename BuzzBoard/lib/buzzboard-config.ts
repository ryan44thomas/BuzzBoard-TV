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
  { id: 'cow-print', label: 'Cow Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 750' preserveAspectRatio='xMidYMid slice'%3E%3Crect width='1200' height='750' fill='%23ffffff'/%3E%3Cg fill='%23111111'%3E%3Cpath d='M42 28 C68 38, 86 86, 82 128 C78 156, 48 160, 34 132 C22 106, 26 44, 42 28 Z'/%3E%3Cpath d='M104 12 C132 4, 182 14, 180 48 C178 82, 142 122, 118 116 C98 110, 108 72, 98 44 C94 28, 94 16, 104 12 Z'/%3E%3Cpath d='M242 24 C284 -10, 378 -14, 412 36 C444 82, 422 122, 372 114 C332 108, 304 128, 256 124 C216 120, 214 48, 242 24 Z'/%3E%3Cpath d='M456 -6 C482 -12, 502 18, 496 58 C492 84, 468 92, 458 68 C448 44, 444 0, 456 -6 Z'/%3E%3Cpath d='M516 42 C558 14, 616 10, 636 52 C656 94, 654 148, 616 164 C584 178, 566 144, 544 134 C514 120, 494 56, 516 42 Z'/%3E%3Cpath d='M674 44 C702 36, 738 48, 748 84 C758 120, 728 164, 696 158 C668 152, 686 112, 674 84 C666 64, 658 48, 674 44 Z'/%3E%3Cpath d='M782 32 C824 14, 876 -4, 906 24 C934 50, 926 102, 888 114 C856 124, 838 148, 808 136 C778 124, 756 44, 782 32 Z'/%3E%3Cpath d='M954 16 C982 2, 1024 16, 1020 56 C1016 92, 984 118, 962 104 C942 90, 956 54, 946 32 C942 24, 946 20, 954 16 Z'/%3E%3Cpath d='M1052 24 C1092 8, 1146 10, 1168 46 C1188 78, 1172 118, 1134 114 C1102 110, 1084 136, 1058 124 C1032 112, 1022 36, 1052 24 Z'/%3E%3Cpath d='M100 184 C132 146, 198 112, 232 146 C264 178, 254 226, 214 236 C178 244, 152 254, 114 244 C84 236, 78 210, 100 184 Z'/%3E%3Cpath d='M306 138 C334 132, 376 168, 396 204 C414 236, 392 264, 362 252 C334 240, 326 208, 304 184 C290 168, 290 142, 306 138 Z'/%3E%3Cpath d='M412 128 C442 122, 464 152, 460 186 C456 218, 424 224, 404 198 C386 174, 392 132, 412 128 Z'/%3E%3Cpath d='M522 184 C562 178, 616 164, 636 202 C656 240, 668 286, 634 298 C602 310, 582 282, 552 284 C518 286, 492 188, 522 184 Z'/%3E%3Cpath d='M694 194 C716 184, 738 212, 734 252 C730 288, 702 308, 684 288 C666 268, 674 204, 694 194 Z'/%3E%3Cpath d='M766 178 C792 168, 824 194, 818 232 C812 266, 780 282, 762 260 C744 238, 744 186, 766 178 Z'/%3E%3Cpath d='M926 176 C968 148, 1034 136, 1064 176 C1094 216, 1114 268, 1076 286 C1040 302, 1012 272, 974 282 C936 292, 896 196, 926 176 Z'/%3E%3Cpath d='M228 278 C258 264, 304 286, 314 328 C324 368, 294 402, 262 392 C234 384, 246 344, 228 318 C216 300, 210 286, 228 278 Z'/%3E%3Cpath d='M436 276 C458 264, 488 232, 508 248 C528 264, 512 304, 526 338 C540 372, 556 418, 524 434 C494 448, 478 408, 452 414 C422 420, 408 290, 436 276 Z'/%3E%3Cpath d='M636 342 C668 326, 718 324, 744 358 C770 392, 766 436, 728 442 C694 448, 676 472, 646 456 C616 440, 608 356, 636 342 Z'/%3E%3Cpath d='M812 296 C836 288, 868 312, 874 354 C880 396, 858 432, 828 422 C802 414, 814 368, 800 338 C792 320, 792 302, 812 296 Z'/%3E%3Cpath d='M1014 326 C1048 312, 1094 334, 1102 378 C1110 422, 1076 458, 1042 446 C1012 436, 1024 394, 1006 366 C994 348, 992 334, 1014 326 Z'/%3E%3Cpath d='M186 438 C222 414, 286 382, 314 416 C342 450, 326 496, 286 502 C250 508, 224 532, 188 518 C156 506, 156 458, 186 438 Z'/%3E%3Cpath d='M364 504 C406 492, 464 494, 484 532 C504 570, 492 612, 454 614 C418 616, 398 636, 368 620 C338 604, 330 514, 364 504 Z'/%3E%3Cpath d='M612 496 C654 474, 718 468, 744 508 C770 548, 756 594, 716 602 C680 610, 658 634, 624 618 C592 602, 580 512, 612 496 Z'/%3E%3Cpath d='M912 436 C944 416, 998 424, 1018 464 C1038 504, 1022 552, 982 560 C946 568, 926 592, 894 574 C864 556, 882 454, 912 436 Z'/%3E%3Cpath d='M246 668 C288 642, 358 634, 386 676 C414 718, 396 756, 354 756 C316 756, 292 764, 252 754 C216 744, 214 688, 246 668 Z'/%3E%3Cpath d='M612 652 C652 634, 714 636, 738 676 C762 716, 746 756, 706 756 C670 756, 648 764, 614 754 C582 744, 580 666, 612 652 Z'/%3E%3Cpath d='M918 662 C958 640, 1024 638, 1050 678 C1076 718, 1058 756, 1016 756 C978 756, 954 764, 918 754 C884 744, 886 680, 918 662 Z'/%3E%3C/g%3E%3C/svg%3E")` },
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
