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
  { id: 'cheetah-print', label: 'Cheetah Print', tier: 'pizazz', background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2100 300' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3Cg id='r1'%3E%3Cpath d='M-15 -12 C-3 -20, 13 -17, 17 -5 C20 7, 10 17, -3 15 C-15 13, -22 0, -15 -12 Z' fill='%23c88e4b'/%3E%3Cpath d='M-29 -14 C-20 -33, 9 -35, 21 -19 C26 -12, 16 -5, 7 -12 C-2 -19, -14 -15, -17 -3 C-20 7, -34 0, -29 -14 Z' fill='%23111111'/%3E%3Cpath d='M15 -3 C29 2, 32 20, 15 29 C4 34, -7 26, 0 17 C7 10, 15 9, 12 0 C10 -5, 12 -5, 15 -3 Z' fill='%23111111'/%3E%3Cpath d='M-25 9 C-18 22, -3 29, -10 34 C-18 38, -34 26, -34 12 C-34 5, -29 3, -25 9 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r2'%3E%3Cpath d='M-12 -14 C3 -19, 17 -10, 15 5 C14 17, -3 20, -14 10 C-22 2, -20 -10, -12 -14 Z' fill='%23c88e4b'/%3E%3Cpath d='M-10 -29 C12 -34, 30 -19, 27 0 C25 10, 14 9, 12 -2 C10 -14, -2 -17, -12 -14 C-20 -12, -19 -27, -10 -29 Z' fill='%23111111'/%3E%3Cpath d='M-27 -9 C-34 7, -24 27, -5 29 C7 31, 9 19, -2 15 C-12 12, -17 0, -15 -9 C-14 -15, -24 -15, -27 -9 Z' fill='%23111111'/%3E%3C/g%3E%3Cg id='r3'%3E%3Cpath d='M-14 -9 C-3 -19, 14 -15, 15 -2 C17 10, 5 19, -7 14 C-17 9, -19 -2, -14 -9 Z' fill='%23c88e4b'/%3E%3Cpath d='M-25 -10 C-17 -27, 5 -31, 14 -17 C19 -12, 9 -7, 2 -12 C-7 -17, -15 -10, -17 -2 C-19 5, -29 -2, -25 -10 Z' fill='%23111111'/%3E%3Cpath d='M17 -7 C29 0, 29 19, 15 24 C7 27, 2 17, 10 10 C17 5, 12 -3, 17 -7 Z' fill='%23111111'/%3E%3Cpath d='M-19 12 C-9 24, 7 26, 3 32 C-2 37, -22 31, -27 17 C-29 10, -22 9, -19 12 Z' fill='%23111111'/%3E%3C/g%3E%3Cpath id='b1' d='M-19 -12 C-7 -24, 15 -20, 20 -5 C25 10, 12 24, -5 20 C-19 17, -27 0, -19 -12 Z' fill='%23111111'/%3E%3Cpath id='b2' d='M-24 -8 C-10 -22, 16 -18, 22 -2 C26 12, 8 22, -8 16 C-20 12, -28 2, -24 -8 Z' fill='%23111111'/%3E%3Cpath id='s1' d='M-10 -7 C-2 -15, 10 -12, 12 -2 C14 8, 3 15, -7 12 C-15 8, -15 0, -10 -7 Z' fill='%23111111'/%3E%3C/defs%3E%3Crect width='2100' height='300' fill='%23f2bf7c'/%3E%3Cg%3E%3Cuse href='%23r1' transform='translate(34, 42) rotate(-22)'/%3E%3Cuse href='%23s1' transform='translate(88, 26) rotate(35)'/%3E%3Cuse href='%23r2' transform='translate(142, 62) rotate(138)'/%3E%3Cuse href='%23b1' transform='translate(198, 34) rotate(-40)'/%3E%3Cuse href='%23r3' transform='translate(254, 58) rotate(18)'/%3E%3Cuse href='%23s1' transform='translate(306, 28) rotate(82)'/%3E%3Cuse href='%23r1' transform='translate(360, 66) rotate(192)'/%3E%3Cuse href='%23b2' transform='translate(418, 36) rotate(-65)'/%3E%3Cuse href='%23r2' transform='translate(476, 56) rotate(42)'/%3E%3Cuse href='%23s1' transform='translate(528, 28) rotate(125)'/%3E%3Cuse href='%23r3' transform='translate(582, 64) rotate(-148)'/%3E%3Cuse href='%23b1' transform='translate(640, 38) rotate(24)'/%3E%3Cuse href='%23r1' transform='translate(698, 60) rotate(76)'/%3E%3Cuse href='%23s1' transform='translate(750, 30) rotate(-88)'/%3E%3Cuse href='%23r2' transform='translate(804, 58) rotate(205)'/%3E%3Cuse href='%23b2' transform='translate(862, 34) rotate(-18)'/%3E%3Cuse href='%23r3' transform='translate(920, 62) rotate(98)'/%3E%3Cuse href='%23s1' transform='translate(972, 28) rotate(-134)'/%3E%3Cuse href='%23r1' transform='translate(1026, 56) rotate(14)'/%3E%3Cuse href='%23b1' transform='translate(1084, 36) rotate(62)'/%3E%3Cuse href='%23r2' transform='translate(1142, 64) rotate(-104)'/%3E%3Cuse href='%23s1' transform='translate(1194, 30) rotate(48)'/%3E%3Cuse href='%23r3' transform='translate(1250, 54) rotate(-32)'/%3E%3Cuse href='%23b2' transform='translate(1308, 34) rotate(84)'/%3E%3Cuse href='%23r1' transform='translate(1364, 62) rotate(-156)'/%3E%3Cuse href='%23s1' transform='translate(1418, 28) rotate(112)'/%3E%3Cuse href='%23r2' transform='translate(1474, 58) rotate(-46)'/%3E%3Cuse href='%23b1' transform='translate(1532, 36) rotate(166)'/%3E%3Cuse href='%23r3' transform='translate(1588, 64) rotate(-22)'/%3E%3Cuse href='%23s1' transform='translate(1640, 30) rotate(54)'/%3E%3Cuse href='%23r1' transform='translate(1696, 56) rotate(134)'/%3E%3Cuse href='%23b2' transform='translate(1754, 34) rotate(-72)'/%3E%3Cuse href='%23r2' transform='translate(1812, 62) rotate(28)'/%3E%3Cuse href='%23s1' transform='translate(1864, 28) rotate(-146)'/%3E%3Cuse href='%23r3' transform='translate(1920, 58) rotate(92)'/%3E%3Cuse href='%23b1' transform='translate(1978, 36) rotate(-38)'/%3E%3Cuse href='%23r1' transform='translate(2034, 60) rotate(120)'/%3E%3Cuse href='%23s1' transform='translate(2082, 32) rotate(-84)'/%3E%3Cuse href='%23b2' transform='translate(28, 152) rotate(44)'/%3E%3Cuse href='%23r2' transform='translate(84, 146) rotate(-30)'/%3E%3Cuse href='%23s1' transform='translate(138, 162) rotate(114)'/%3E%3Cuse href='%23r3' transform='translate(194, 148) rotate(174)'/%3E%3Cuse href='%23b1' transform='translate(250, 156) rotate(-58)'/%3E%3Cuse href='%23r1' transform='translate(308, 144) rotate(28)'/%3E%3Cuse href='%23s1' transform='translate(362, 164) rotate(152)'/%3E%3Cuse href='%23r2' transform='translate(418, 150) rotate(-116)'/%3E%3Cuse href='%23b2' transform='translate(476, 158) rotate(20)'/%3E%3Cuse href='%23r3' transform='translate(534, 146) rotate(88)'/%3E%3Cuse href='%23s1' transform='translate(588, 162) rotate(-46)'/%3E%3Cuse href='%23r1' transform='translate(644, 152) rotate(168)'/%3E%3Cuse href='%23b1' transform='translate(702, 144) rotate(-22)'/%3E%3Cuse href='%23r2' transform='translate(758, 160) rotate(56)'/%3E%3Cuse href='%23s1' transform='translate(812, 146) rotate(136)'/%3E%3Cuse href='%23r3' transform='translate(868, 154) rotate(-72)'/%3E%3Cuse href='%23b2' transform='translate(926, 162) rotate(30)'/%3E%3Cuse href='%23r1' transform='translate(984, 148) rotate(-150)'/%3E%3Cuse href='%23s1' transform='translate(1038, 164) rotate(94)'/%3E%3Cuse href='%23r2' transform='translate(1094, 152) rotate(-42)'/%3E%3Cuse href='%23b1' transform='translate(1152, 146) rotate(124)'/%3E%3Cuse href='%23r3' transform='translate(1208, 158) rotate(-84)'/%3E%3Cuse href='%23s1' transform='translate(1262, 144) rotate(40)'/%3E%3Cuse href='%23r1' transform='translate(1318, 156) rotate(-128)'/%3E%3Cuse href='%23b2' transform='translate(1376, 148) rotate(72)'/%3E%3Cuse href='%23r2' transform='translate(1432, 162) rotate(-18)'/%3E%3Cuse href='%23s1' transform='translate(1486, 146) rotate(158)'/%3E%3Cuse href='%23r3' transform='translate(1542, 154) rotate(-96)'/%3E%3Cuse href='%23b1' transform='translate(1600, 144) rotate(52)'/%3E%3Cuse href='%23r1' transform='translate(1656, 160) rotate(-164)'/%3E%3Cuse href='%23s1' transform='translate(1710, 148) rotate(106)'/%3E%3Cuse href='%23r2' transform='translate(1766, 156) rotate(-62)'/%3E%3Cuse href='%23b2' transform='translate(1824, 162) rotate(16)'/%3E%3Cuse href='%23r3' transform='translate(1880, 146) rotate(142)'/%3E%3Cuse href='%23s1' transform='translate(1934, 158) rotate(-54)'/%3E%3Cuse href='%23r1' transform='translate(1990, 150) rotate(82)'/%3E%3Cuse href='%23b1' transform='translate(2048, 160) rotate(-112)'/%3E%3Cuse href='%23s1' transform='translate(2088, 146) rotate(24)'/%3E%3Cuse href='%23r3' transform='translate(38, 246) rotate(52)'/%3E%3Cuse href='%23s1' transform='translate(92, 262) rotate(-30)'/%3E%3Cuse href='%23b1' transform='translate(148, 238) rotate(114)'/%3E%3Cuse href='%23r1' transform='translate(204, 256) rotate(174)'/%3E%3Cuse href='%23s1' transform='translate(256, 232) rotate(-58)'/%3E%3Cuse href='%23r2' transform='translate(312, 248) rotate(28)'/%3E%3Cuse href='%23b2' transform='translate(370, 260) rotate(152)'/%3E%3Cuse href='%23s1' transform='translate(424, 234) rotate(-116)'/%3E%3Cuse href='%23r3' transform='translate(480, 252) rotate(20)'/%3E%3Cuse href='%23b1' transform='translate(538, 240) rotate(88)'/%3E%3Cuse href='%23s1' transform='translate(592, 262) rotate(-46)'/%3E%3Cuse href='%23r1' transform='translate(648, 246) rotate(168)'/%3E%3Cuse href='%23b2' transform='translate(706, 234) rotate(-22)'/%3E%3Cuse href='%23s1' transform='translate(760, 258) rotate(56)'/%3E%3Cuse href='%23r2' transform='translate(816, 242) rotate(136)'/%3E%3Cuse href='%23b1' transform='translate(874, 256) rotate(-72)'/%3E%3Cuse href='%23s1' transform='translate(928, 232) rotate(30)'/%3E%3Cuse href='%23r3' transform='translate(984, 248) rotate(-150)'/%3E%3Cuse href='%23b2' transform='translate(1042, 260) rotate(94)'/%3E%3Cuse href='%23s1' transform='translate(1096, 236) rotate(-42)'/%3E%3Cuse href='%23r1' transform='translate(1152, 252) rotate(124)'/%3E%3Cuse href='%23b1' transform='translate(1210, 240) rotate(-84)'/%3E%3Cuse href='%23s1' transform='translate(1264, 262) rotate(40)'/%3E%3Cuse href='%23r2' transform='translate(1320, 246) rotate(-128)'/%3E%3Cuse href='%23b2' transform='translate(1378, 234) rotate(72)'/%3E%3Cuse href='%23s1' transform='translate(1432, 258) rotate(-18)'/%3E%3Cuse href='%23r3' transform='translate(1488, 244) rotate(158)'/%3E%3Cuse href='%23b1' transform='translate(1546, 256) rotate(-96)'/%3E%3Cuse href='%23s1' transform='translate(1600, 232) rotate(52)'/%3E%3Cuse href='%23r1' transform='translate(1656, 248) rotate(-164)'/%3E%3Cuse href='%23b2' transform='translate(1714, 260) rotate(106)'/%3E%3Cuse href='%23s1' transform='translate(1768, 236) rotate(-62)'/%3E%3Cuse href='%23r2' transform='translate(1824, 252) rotate(16)'/%3E%3Cuse href='%23b1' transform='translate(1882, 240) rotate(142)'/%3E%3Cuse href='%23s1' transform='translate(1936, 262) rotate(-54)'/%3E%3Cuse href='%23r3' transform='translate(1992, 246) rotate(82)'/%3E%3Cuse href='%23b2' transform='translate(2050, 256) rotate(-112)'/%3E%3C/g%3E%3C/svg%3E")` },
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
