import site from '../content/site.json'
import Seo from '../components/seo/Seo.jsx'
import Section from '../components/ui/Section.jsx'
import Prose from '../components/ui/Prose.jsx'
import PhoneLink from '../components/ui/PhoneLink.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'

/** Shared layout for Privacy Policy and Disclaimer. `content` is the page's JSON file. */
export default function LegalPage({ content, path }) {
  const a = site.address
  return (
    <>
      <Seo title={content.seo.title} description={content.seo.description} />

      <PageHeader
        title={content.heading}
        intro={content.intro}
        breadcrumbs={[{ label: content.heading, to: path }]}
      />

      <Section tone="white">
        <Prose>
          <p className="text-base text-muted">Last updated: {content.updated}</p>
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </section>
          ))}

          <h2>Contact us</h2>
          <p>
            {site.legalName}<br />
            {a.street}{a.suite ? `, ${a.suite}` : ''}, {a.city}, {a.state} {a.zip}<br />
            <PhoneLink phone={site.phone} /> · <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </Prose>
      </Section>
    </>
  )
}
