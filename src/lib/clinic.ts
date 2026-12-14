export const street = '47, J2 Block, Johar Town, near Expo Centre'
export const address = street + ', Lahore, Pakistan'
export const experience = 'Homeopathic doctor with 5+ years of experience'
export const clinicTitle = 'Homeopathic Clinic in Lahore | Dr. Saima Absar'
export const clinicDescription = 'Book an in-person consultation with Dr. Saima Absar near Expo Centre in Johar Town, Lahore, or arrange an online homeopathic consultation.'

// Resolve legacy Payload values without overwriting newer editorial changes.
export function updateAddress(value: string) {
  return value.replace(/679 A F2, Phase 1, Johar Town/gi, street)
}

export function credentials(value?: string | null) {
  return !value || /to be verified|must be verified|before production launch/i.test(value) ? experience : value
}

export function publicLink(value?: string | null) {
  if (!value || /careandcuredemo/i.test(value)) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.pathname !== '/'
  } catch {
    return false
  }
}

export function portrait<T extends { filename?: string | null; alt?: string | null }>(media: T | number | null | undefined) {
  if (!media || typeof media === 'number' || /placeholder/i.test([media.filename, media.alt].join(' '))) return null
  return media
}

export const clinicInstagram = 'https://www.instagram.com/care_with_dr.saima/'

export function instagramProfile(value?: string | null) {
  return value && publicLink(value) ? value : clinicInstagram
}

export const clinicHours = '11:00 AM – 9:00 PM'

export function displayHours(row: { days: string; hours: string; closed?: boolean | null }) {
  if (row.closed) return 'Closed'
  return row.days === 'Monday – Saturday' && row.hours === '10:00 AM – 7:00 PM' ? clinicHours : row.hours
}
