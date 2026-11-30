import site from '../../content/site.json'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'

const tones = { light: 'bg-ivory', white: 'bg-white', tint: 'bg-navy-50' }

/**
 * Closing call-to-action: a navy card with a burgundy accent. It has no top padding,
 * so it sits close to the section above. Set `tone` to that section's background.
 */
export default function CtaBanner({ heading, body, tone = 'light' }) {
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`
  return (
    <section aria-labelledby="cta-heading" className={tones[tone] ?? tones.light}>
      <Container className="pb-16 sm:pb-20">
        <div className="on-dark reveal relative overflow-hidden rounded-3xl bg-navy-900 px-7 py-10 text-navy-100 sm:px-12 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border border-navy-300/20" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-28 size-56 rounded-full bg-burgundy-700/60" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="cta-heading" className="text-h2 text-white">{heading}</h2>
              <p className="mt-4 text-lead text-navy-100">{body}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/contact" variant="light" size="lg">{site.consultationLabel}</Button>
              <Button to={tel} variant="outline-light" size="lg">Call {site.phone}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
