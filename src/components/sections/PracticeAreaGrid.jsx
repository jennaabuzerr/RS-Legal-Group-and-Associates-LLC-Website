import { Link } from 'react-router-dom'

// Simple line icons, one per practice area slug; unknown slugs get the scales.
export const practiceIcons = {
  'real-estate': <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  'personal-injury': <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />,
  'divorce-and-family': <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 2-5 4-5s6 2 6 5" /></>,
  'criminal-defense': <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />,
  foreclosure: <><path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6" /><path d="M3 3l18 18" /></>,
  business: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  default: <path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8" />,
}
const tints = ['bg-navy-900', 'bg-burgundy-700', 'bg-navy-700']

export default function PracticeAreaGrid({ items, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((area, i) => (
        <li key={area.slug} className="reveal" style={{ '--reveal-delay': `${i * 80}ms` }}>
          <Link
            to={`/practice-areas/${area.slug}`}
            className="group flex h-full min-h-56 flex-col rounded-2xl border border-line bg-white p-7 no-underline transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-navy-300 hover:shadow-[0_18px_40px_-20px_rgb(18_33_59/0.35)] sm:p-8"
          >
            <span className={`grid size-14 place-items-center rounded-xl ${tints[i % tints.length]} text-white transition-transform duration-300 group-hover:scale-105`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {practiceIcons[area.slug] ?? practiceIcons.default}
              </svg>
            </span>
            <H className="mt-6 font-serif text-[1.75rem] leading-tight font-semibold text-navy-900 transition-colors group-hover:text-burgundy-700">{area.title}</H>
            <p className="mt-3 flex-1 text-muted">{area.summary}</p>
            <span className="mt-6 text-sm font-semibold text-burgundy-700">
              Learn more<span className="sr-only"> about {area.title}</span> <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
