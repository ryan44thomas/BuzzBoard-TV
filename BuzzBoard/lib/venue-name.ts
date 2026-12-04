const defaultVenueScreenIds = new Set(['demo', 'default'])

export function venueNameForScreenId(screenId: string) {
  const normalizedId = screenId.trim().toLowerCase().replace(/[_\s]+/g, '-')

  if (defaultVenueScreenIds.has(normalizedId)) {
    return 'The Local Taphouse'
  }

  return normalizedId
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
