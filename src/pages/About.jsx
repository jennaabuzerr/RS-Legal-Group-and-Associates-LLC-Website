import about from '../content/about.json'
import reviews from '../content/reviews.json'
import attorneys from '../content/attorneys.json'
import practiceAreas from '../content/practice-areas.json'
import Seo from '../components/seo/Seo.jsx'
import Container from '../components/ui/Container.jsx'
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Prose from '../components/ui/Prose.jsx'
import Button from '../components/ui/Button.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'

// One line icon per value card, in the order they appear in about.json.
const valueIcons = [
  <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 11h.01M12 11h.01M15 11h.01" /></>,
  <><circle cx="12" cy="12" r="3" /><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /></>,
  <><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" /></>,
]
const valueTints = ['bg-navy-900', 'bg-burgundy-700', 'bg-navy-700']

function Icon({ children, className = 'size-6' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

export default function About() {
  const quote = reviews.show ? reviews.items.find((r) => r.author === about.quote?.author) : null
  const stats = [
    { value: '2006', label: 'Serving clients since' },
    { value: String(attorneys.items.length), label: 'Attorneys, both fluent in Arabic and English' },
    { value: String(practiceAreas.items.length), label: 'Practice areas' },
    reviews.summary && { value: `${reviews.summary.average} ★`, label: `From ${reviews.summary.count} ${reviews.summary.source} reviews` },
  ].filter(Boolean)

  return (
    <>
      <Seo title={about.seo.title} description={about.seo.description} />

      <header className="on-dark relative overflow-hidden bg-navy-950 text-navy-100">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-32 size-[38rem] rounded-full border border-navy-300/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 right-10 size-[26rem] rounded-full border border-navy-300/10" />
        <Container className="relative pt-10 sm:pt-14 lg:pt-16">
          <div className="mb-8"><Breadcrumbs onDark items={[{ label: 'About', to: '/about' }]} /></div>
          <p className="eyebrow mb-3">About the firm</p>
          <h1 className="max-w-3xl text-h1 text-white">{about.heading}</h1>
          <p className="mt-5 max-w-2xl text-lead text-navy-100">{about.intro}</p>
        </Container>
        <div className="relative mt-12 border-t border-white/10 bg-navy-900">
          <Container>
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div key={s.label} className={`py-7 pr-4 ${i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-white/10 pl-5 lg:pl-8' : ''} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''}`}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-4xl font-semibold text-white">{s.value}</dd>
                  <dd className="mt-1 text-sm text-navy-300">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </header>

      <Section tone="white" labelledBy="story-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Heading id="story-heading" eyebrow="Who we are">How the firm grew</Heading>
            <Prose className="mt-6">
              {about.story.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </Prose>
          </div>
          {about.timeline?.items?.length > 0 && (
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-ivory p-7 ring-1 ring-line sm:p-8">
                <h3 className="text-h3">{about.timeline.heading}</h3>
                <ol className="mt-6 space-y-6 border-l-2 border-navy-100 pl-6">
                  {about.timeline.items.map((m) => (
                    <li key={m.year + m.text} className="relative">
                      <span aria-hidden="true" className="absolute top-1.5 -left-[2.06rem] size-4 rounded-full border-4 border-ivory bg-burgundy-700" />
                      <p className="font-serif text-2xl font-semibold text-navy-900">{m.year}</p>
                      <p className="mt-1 text-muted">{m.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </Section>

      {quote && (
        <section aria-label="What a client says" className="on-dark relative overflow-hidden bg-burgundy-700 text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full border border-white/15" />
          <Container className="reveal relative py-14 sm:py-16">
            <figure className="mx-auto max-w-3xl text-center">
              <span aria-hidden="true" className="block font-serif text-8xl leading-[0.5] text-white/40">“</span>
              <blockquote className="mt-6 font-serif text-2xl leading-snug text-white sm:text-3xl">{quote.text}</blockquote>
              <figcaption className="mt-5 text-navy-100">{quote.author}{quote.source ? `, ${quote.source} review` : ''}</figcaption>
              <p className="mt-6 text-xs text-navy-100/80">{reviews.disclaimer}</p>
            </figure>
          </Container>
        </section>
      )}

      <Section tone="tint" labelledBy="values-heading">
        <Heading id="values-heading" eyebrow="What you can expect">Our values</Heading>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {about.values.map((value, i) => (
            <li key={value.title} className="reveal rounded-2xl bg-white p-7 ring-1 ring-line sm:p-8" style={{ '--reveal-delay': `${i * 80}ms` }}>
              <span className={`grid size-14 place-items-center rounded-xl text-white ${valueTints[i % valueTints.length]}`}>
                <Icon className="size-7">{valueIcons[i % valueIcons.length]}</Icon>
              </span>
              <h3 className="mt-6 text-h3">{value.title}</h3>
              <p className="mt-3 text-muted">{value.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="community-heading">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Heading id="community-heading" eyebrow={about.community.eyebrow}>{about.community.heading}</Heading>
            <p className="mt-4 text-lead text-ink">{about.community.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/attorneys" variant="secondary">Meet our attorneys</Button>
              <Button to="/practice-areas" variant="outline">See practice areas</Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="on-dark relative overflow-hidden rounded-3xl bg-navy-900 p-8 text-center sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 size-44 rounded-full bg-burgundy-700/70" />
              <p lang="ar" dir="rtl" className="relative font-serif text-5xl text-white">نتحدث العربية</p>
              <p className="relative mt-3 font-serif text-3xl text-navy-100">We speak English</p>
              <p className="relative mt-5 text-sm text-navy-300">Explain your situation in the language you're most comfortable with.</p>
            </div>
          </div>
        </div>
      </Section>

      <CtaBanner heading={about.cta.heading} body={about.cta.body} tone="white" />
    </>
  )
}
