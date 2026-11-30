import { Link, useParams } from 'react-router-dom'
import attorneys from '../content/attorneys.json'
import practiceAreas from '../content/practice-areas.json'
import reviews from '../content/reviews.json'
import site from '../content/site.json'
import Seo from '../components/seo/Seo.jsx'
import JsonLd from '../components/seo/JsonLd.jsx'
import { attorneySchema, isReal } from '../lib/schema.js'
import Container from '../components/ui/Container.jsx'
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx'
import Prose from '../components/ui/Prose.jsx'
import Photo from '../components/ui/Photo.jsx'
import Button from '../components/ui/Button.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { practiceIcons } from '../components/sections/PracticeAreaGrid.jsx'
import NotFound from './NotFound.jsx'

const credentialIcons = {
  Education: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
  'Bar admissions': <><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8" /></>,
  Recognition: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></>,
  Languages: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></>,
  Memberships: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 1 0 0-6M18 20c0-2-1-3.5-2.5-4.3" /></>,
}

function Icon({ children, className = 'size-5' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

function CredentialList({ title, items }) {
  // Hide entries that are still [placeholders] so visitors never see brackets.
  const shown = (items ?? []).filter((item) => isReal(item) && !/\[[^\]]*\]/.test(item))
  if (!shown.length) return null
  return (
    <div className="flex gap-4 border-t border-line pt-5 first:border-t-0 first:pt-0">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
        <Icon>{credentialIcons[title]}</Icon>
      </span>
      <div>
        <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-burgundy-700 uppercase">{title}</h3>
        <ul className="mt-1.5 space-y-1 text-ink">
          {shown.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    </div>
  )
}

/** Reviews that name this attorney, by first or last name. */
function reviewsFor(person) {
  if (!reviews.show) return []
  const names = person.name.replace(/\b[A-Z]\.\s*/g, '').split(/\s+/).filter((n) => n.length > 2)
  return reviews.items.filter((r) => names.some((n) => new RegExp(`\\b${n}\\b`, 'i').test(r.text))).slice(0, 2)
}

export default function Attorney() {
  const { slug } = useParams()
  const person = attorneys.items.find((a) => a.slug === slug)
  if (!person) return <NotFound />

  const areas = practiceAreas.items.filter((p) => person.practiceAreas.includes(p.title))
  const education = (person.education ?? []).map((e) => [e.degree, e.school, e.year].filter(Boolean).join(', '))
  const quotes = reviewsFor(person)
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`
  const firstName = person.name.split(' ')[0]

  // Short facts shown as chips under the name. Built only from confirmed fields.
  const facts = [
    person.barAdmissions?.find((b) => /\d{4}/.test(b)) && `Admitted in ${person.barAdmissions.find((b) => /\d{4}/.test(b)).match(/\d{4}/)[0]}`,
    person.languages?.length > 1 && person.languages.join(' & '),
    ...(person.honors ?? []),
  ].filter(Boolean)

  return (
    <>
      <Seo
        title={person.seo?.title ?? `${person.name}, ${person.title}`}
        description={person.seo?.description ?? person.summary}
        image={person.photo ?? undefined}
        type="profile"
      />
      <JsonLd data={attorneySchema(person)} />

      <header className="on-dark relative overflow-hidden bg-navy-950 text-navy-100">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-32 size-[38rem] rounded-full border border-navy-300/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 right-10 size-[26rem] rounded-full border border-navy-300/10" />
        <Container className="relative py-10 sm:py-14 lg:py-16">
          <div className="mb-8">
            <Breadcrumbs onDark items={[{ label: 'Attorneys', to: '/attorneys' }, { label: person.name, to: `/attorneys/${person.slug}` }]} />
          </div>
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
            <div className="md:col-span-5 lg:col-span-4">
              <div className="relative mr-5 mb-5">
                <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-3xl bg-burgundy-700" />
                <Photo src={person.photo} alt={person.photoAlt} label="[Professional headshot]" priority width={600} height={750} className="relative aspect-[4/5] w-full rounded-3xl" />
              </div>
            </div>
            <div className="md:col-span-7 lg:col-span-8">
              <p className="eyebrow mb-3">{person.title}</p>
              <h1 className="text-h1 text-white">{person.name}</h1>
              <p className="mt-5 max-w-2xl text-lead text-navy-100">{person.summary}</p>
              {facts.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {facts.map((f) => (
                    <li key={f} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white">{f}</li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="light" size="lg">{site.consultationLabel}</Button>
                <Button to={tel} variant="outline-light" size="lg">Call {site.phone}</Button>
              </div>
              {person.email && (
                <p className="mt-6"><a href={`mailto:${person.email}`} className="font-semibold text-white">{person.email}</a></p>
              )}
            </div>
          </div>
        </Container>
      </header>

      <section aria-labelledby="about-heading" className="bg-white py-14 sm:py-16 lg:py-20">
        <Container className="reveal">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3">Background</p>
              <h2 id="about-heading" className="text-h2">About {firstName}</h2>
              <Prose className="mt-6">{person.bio.map((p, i) => <p key={i}>{p}</p>)}</Prose>
            </div>
            <aside aria-label="Credentials" className="lg:col-span-5">
              <div className="space-y-5 rounded-3xl bg-ivory p-7 ring-1 ring-line sm:p-8">
                <CredentialList title="Education" items={education} />
                <CredentialList title="Bar admissions" items={person.barAdmissions} />
                <CredentialList title="Recognition" items={person.honors} />
                <CredentialList title="Languages" items={person.languages} />
                <CredentialList title="Memberships" items={person.memberships} />
              </div>
            </aside>
          </div>

          {areas.length > 0 && (
            <div className="mt-14">
              <h2 className="text-h3">How {firstName} can help</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {areas.map((a, i) => (
                  <li key={a.slug}>
                    <Link
                      to={`/practice-areas/${a.slug}`}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 no-underline transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-[0_14px_30px_-18px_rgb(18_33_59/0.35)]"
                    >
                      <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${['bg-navy-900', 'bg-burgundy-700', 'bg-navy-700'][i % 3]}`}>
                        <Icon className="size-6">{practiceIcons[a.slug] ?? practiceIcons.default}</Icon>
                      </span>
                      <span className="font-semibold text-navy-900 group-hover:text-burgundy-700">{a.title}</span>
                      <span aria-hidden="true" className="ml-auto text-burgundy-700 transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {quotes.length > 0 && (
        <section aria-labelledby="client-words" className="bg-navy-50 py-14 sm:py-16">
          <Container className="reveal">
            <h2 id="client-words" className="text-h3">What clients say about {firstName}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {quotes.map((q) => (
                <figure key={q.author} className="relative rounded-3xl bg-white p-7 ring-1 ring-line sm:p-8">
                  <span aria-hidden="true" className="absolute top-4 right-6 font-serif text-7xl leading-none text-navy-100">“</span>
                  <p aria-hidden="true" className="tracking-widest text-burgundy-700">★★★★★</p>
                  <blockquote className="mt-3 font-serif text-xl leading-relaxed text-navy-900">“{q.text}”</blockquote>
                  <figcaption className="mt-4 text-sm text-muted">{q.author}{q.source ? `, ${q.source} review` : ''}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">{reviews.disclaimer}</p>
          </Container>
        </section>
      )}

      <CtaBanner heading={attorneys.page.cta.heading} body={attorneys.page.cta.body} tone={quotes.length > 0 ? 'tint' : 'white'} />
    </>
  )
}
