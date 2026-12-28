import type { HomepageSetting } from '@/payload-types'

export function resolveConsultationOptions(homepage: Pick<HomepageSetting, 'appointmentCopy' | 'consultationOptions'>) {
  const copy = homepage.appointmentCopy
  const existing = copy.useExisting ? homepage.consultationOptions : undefined

  const cards = [
    { kind: 'online', title: copy.onlineTitle, description: copy.onlineText, benefits: copy.onlineBenefits, label: copy.onlineButton, message: copy.onlineMessage, existing: existing?.videoConsultation },
    { kind: 'clinic', title: copy.clinicTitle, description: copy.clinicText, benefits: copy.clinicBenefits, label: copy.clinicButton, message: copy.clinicMessage, existing: existing?.clinicVisit },
  ] as const

  return {
    eyebrow: existing ? existing.eyebrow || undefined : copy.eyebrow,
    heading: existing?.heading || copy.heading,
    intro: existing?.intro || undefined,
    feeNote: copy.feeNote,
    cards: cards.map(({ existing: option, ...card }) => ({
      ...card,
      title: option?.title || card.title,
      description: option?.description || card.description,
      benefits: (option?.benefits?.length ? option.benefits.map(({ benefit }) => benefit) : card.benefits.split(/\r?\n/))
        .map((benefit) => benefit.trim()).filter(Boolean),
      label: option?.ctaLabel || card.label,
    })),
  }
}
