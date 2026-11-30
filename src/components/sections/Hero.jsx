import site from '../../content/site.json'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'

/** Skyline drawn in SVG, shown until a real photo or video is set in home.json. */
function Skyline() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1280 780" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <rect x="0" y="470" width="1280" height="310" fill="#0b1527" opacity="0.55" />
      <path d="M0 520H120V470H260V500H420V430H600V490H760V450H900V505H1060V460H1280V780H0Z" fill="#12213b" />
      <path d="M0 610H1280V780H0Z" fill="#0b1527" />
      <g fill="#9fb0c9" opacity="0.14">
        {[450, 480, 510, 540].map((x) => <rect key={x} x={x} y="450" width="18" height="14" />)}
        {[790, 820, 850].map((x) => <rect key={x} x={x} y="470" width="18" height="14" />)}
        {[1090, 1120, 1150, 1180].map((x) => <rect key={x} x={x} y="480" width="18" height="14" />)}
      </g>
    </svg>
  )
}

/**
 * Full-width "cinematic" hero. Set hero.video (an .mp4 in public/) or hero.image in
 * home.json to replace the drawn skyline. Video is muted, loops, and is skipped for
 * visitors who prefer reduced motion (they see the poster image instead).
 */
export default function Hero({ eyebrow, heading, subheading, image, imageAlt, video }) {
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`
  return (
    <section aria-labelledby="hero-heading" className="on-dark relative isolate overflow-hidden bg-gradient-to-b from-navy-700 via-navy-800 to-navy-950 text-white">
      {video ? (
        <video className="hero-video absolute inset-0 -z-10 size-full object-cover" src={video} poster={image ?? undefined} autoPlay muted loop playsInline aria-hidden="true" />
      ) : image ? (
        <img src={image} alt={imageAlt} className="absolute inset-0 -z-10 size-full object-cover" fetchpriority="high" />
      ) : (
        <div className="absolute inset-0 -z-10"><Skyline /></div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/70 via-navy-950/30 to-transparent" />
      {(video || image) && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-navy-950/20" />}

      <Container className="flex min-h-[34rem] flex-col justify-end gap-10 pt-24 pb-14 sm:min-h-[40rem] lg:min-h-[44rem] lg:flex-row lg:items-end lg:justify-between lg:pb-20">
        <div className="max-w-3xl">
          {eyebrow && <p className="hero-in mb-5 text-sm font-medium text-navy-300 sm:text-base">{eyebrow}</p>}
          <h1 id="hero-heading" className="hero-in font-serif text-[clamp(2.6rem,1.6rem+4.4vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-white" style={{ '--hero-delay': '80ms' }}>
            {heading}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lead text-navy-100" style={{ '--hero-delay': '160ms' }}>{subheading}</p>
        </div>
        <div className="hero-in flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col" style={{ '--hero-delay': '240ms' }}>
          <Button to="/contact" size="lg">{site.consultationLabel}</Button>
          <Button to={tel} variant="outline-light" size="lg">Call {site.phone}</Button>
        </div>
      </Container>
    </section>
  )
}
