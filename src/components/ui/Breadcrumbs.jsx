import { Link } from 'react-router-dom'
import JsonLd from '../seo/JsonLd.jsx'
import { breadcrumbSchema } from '../../lib/schema.js'

/** Visible breadcrumb trail plus BreadcrumbList structured data. Last item is the current page. */
export default function Breadcrumbs({ items, onDark = false }) {
  const trail = [{ label: 'Home', to: '/' }, ...items]
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${onDark ? 'text-navy-300' : 'text-muted'}`}>
          {trail.map((item, i) => {
            const last = i === trail.length - 1
            return (
              <li key={item.to} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={onDark ? 'text-white' : 'text-ink'}>{item.label}</span>
                ) : (
                  <>
                    <Link to={item.to} className={`no-underline hover:underline ${onDark ? 'text-navy-300 hover:text-white' : 'text-muted hover:text-burgundy-700'}`}>{item.label}</Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
