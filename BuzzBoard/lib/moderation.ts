const blockedTerms = [
  'fuck', 'fucker', 'fucking', 'shit', 'bullshit', 'bitch', 'bitches', 'asshole', 'bastard',
  'cunt', 'dickhead', 'motherfucker', 'nigger', 'nigga', 'faggot', 'tranny', 'kike', 'chink',
  'spic', 'wetback', 'retard',
]

const blockedPattern = new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${blockedTerms.join('|')})(?:$|[^\\p{L}\\p{N}])`, 'iu')

export function containsBlockedLanguage(value: string) {
  const normalized = value.normalize('NFKC').replace(/[0-9@!$]/g, (char) => ({ '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '!': 'i', '$': 's' })[char] ?? char)
  return blockedPattern.test(normalized)
}
