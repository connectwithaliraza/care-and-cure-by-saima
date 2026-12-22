import type { WhatsappSetting } from '@/payload-types'
import { WhatsAppLink } from './WhatsAppLink'

export function getWhatsAppURL(settings: WhatsappSetting) {
  const number = settings.number.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(settings.prefilledMessage || '')}`
}

export function WhatsAppButton({ settings }: { settings: WhatsappSetting }) {
  if (!settings.enabled) return null
  return <WhatsAppLink number={settings.number} message={settings.prefilledMessage || ''} placement="floating" className="whatsapp-float-home"><span className="sr-only">{settings.buttonLabel || 'Chat on WhatsApp'}</span></WhatsAppLink>
}
