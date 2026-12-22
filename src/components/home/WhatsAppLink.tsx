'use client'

type Props = {
  number: string
  message: string
  placement: string
  children: React.ReactNode
  className?: string
}

export function WhatsAppIcon() {
  return <svg className="wa-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a12.8 12.8 0 0 0-11 19.4L3.4 29l6.8-1.6A13 13 0 1 0 16 3Zm0 23.5c-2 0-3.9-.6-5.5-1.5l-.4-.2-4 .9 1-3.9-.2-.4A10.4 10.4 0 1 1 16 26.5Zm5.7-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-2-.8-3.4-2.5-4-3.6-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.6-.5-.8-.5h-.7c-.2 0-.6.1-1 .5-.3.4-1.3 1.3-1.3 3.2 0 1.9 1.4 3.7 1.6 4 .2.2 2.7 4.2 6.6 5.8.9.4 1.6.6 2.2.7.9.3 1.8.2 2.4.1.8-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.4-.3-.8-.4Z"/></svg>
}

export function PhoneIcon() {
  return <svg className="call-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5 4.6 4.7c-.8.4-1.2 1.3-1 2.2 1.6 6.8 6.8 12 13.6 13.6.9.2 1.8-.2 2.2-1l1.2-2.6c.3-.7.1-1.5-.5-1.9l-3.2-2.1c-.6-.4-1.4-.3-1.9.2l-1.3 1.3a13 13 0 0 1-4.1-4.1L10.9 9c.5-.5.6-1.3.2-1.9L9 3.9c-.4-.6-1.2-.8-1.8-.4Z"/></svg>
}

export function WhatsAppLink({ number, message, placement, children, className = 'home-button home-button-whatsapp' }: Props) {
  const href = `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
  function track() {
    const win = window as typeof window & { dataLayer?: Record<string, unknown>[] }
    win.dataLayer?.push({ event: 'whatsapp_click', placement })
  }
  return <a className={className} href={href} target="_blank" rel="noreferrer" onClick={track}><WhatsAppIcon />{children}</a>
}

export function TrackedLink({ href, event, placement, children, className }: { href: string; event: string; placement: string; children: React.ReactNode; className?: string }) {
  function track() {
    const win = window as typeof window & { dataLayer?: Record<string, unknown>[] }
    win.dataLayer?.push({ event, placement })
  }
  return <a href={href} className={className} onClick={track}>{children}</a>
}
