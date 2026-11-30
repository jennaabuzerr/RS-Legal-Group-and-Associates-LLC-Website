import site from '../../content/site.json'
import { isReal } from '../../lib/schema.js'

/** One-line office address, or '' while any part is still a [placeholder]. */
export function officeAddress() {
  const a = site.address
  const parts = [a.street, a.city, a.state, a.zip]
  if (!parts.every(isReal)) return ''
  return `${a.street}${isReal(a.suite) ? ` ${a.suite}` : ''}, ${a.city}, ${a.state} ${a.zip}`
}

/** Google Maps link that opens directions to the office in a new tab. */
export function directionsUrl() {
  const address = officeAddress()
  return address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : ''
}

/**
 * Map of the office, shown as soon as the page opens.
 * Until the address in site.json is filled in, a labeled placeholder shows instead.
 */
export default function OfficeMap() {
  const address = officeAddress()
  const frame = 'aspect-[4/3] w-full overflow-hidden rounded-sm border border-line bg-navy-50'

  if (!address) {
    return (
      <div className={`${frame} grid place-items-center p-6 text-center text-sm text-muted`}>
        [Map appears here once the office address is filled in site.json]
      </div>
    )
  }

  return (
    <div className={frame}>
      <iframe
        title={`Map showing ${site.firmName} at ${address}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
        className="size-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
