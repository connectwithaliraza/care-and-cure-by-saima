import { displayHours, instagramProfile, publicLink } from '@/lib/clinic'
import type { ClinicTiming, ContactInformation, HomepageSetting, SiteSetting, SocialMedia } from '@/payload-types'

type Props = { site: SiteSetting; contact: ContactInformation; social: SocialMedia; timings: ClinicTiming; copy?: HomepageSetting['footerCopy'] }

export function Footer({ site, contact, social, timings, copy }: Props) {
  const links = [
    ['Facebook', social.facebookURL], ['Instagram', instagramProfile(social.instagramURL)], ['YouTube', social.youtubeURL], ['TikTok', social.tiktokURL],
  ].filter((item): item is [string, string] => publicLink(item[1]))

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><p className="footer-title">{site.siteName}</p><p>{site.doctorName}</p><p className="muted">{site.clinicType}</p></div>
        <div><h3>{copy?.contact ?? 'Contact'}</h3><a href={`tel:${contact.phone}`}>{contact.phone}</a>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}<p>{contact.address}</p></div>
        <div><h3>{copy?.clinicHours ?? 'Clinic hours'}</h3>{timings.schedule?.map((row) => <p key={row.id || row.days}><span>{row.days}</span> {displayHours(row)}</p>)}<p className="muted">{timings.appointmentNote}</p></div>
        {links.length ? <div><h3>{copy?.follow ?? 'Follow'}</h3>{links.map(([label, url]) => <a href={url} target="_blank" rel="noreferrer" key={label}>{label}</a>)}</div> : null}
      </div>
      <div className="container footer-legal"><a href="/privacy-policy">{copy?.privacy ?? 'Privacy'}</a><a href="/terms">{copy?.terms ?? 'Terms'}</a><a href="/medical-disclaimer">{copy?.medical ?? 'Medical disclaimer'}</a></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.siteName}</span><span>{copy?.disclaimer ?? 'Information on this website does not replace medical advice.'}</span></div>
    </footer>
  )
}
