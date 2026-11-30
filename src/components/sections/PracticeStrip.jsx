/**
 * Burgundy band of practice area names that scrolls sideways without stopping.
 * Decorative (the practice area tiles below hold the real links), so it is hidden
 * from screen readers. It does not move for visitors who prefer reduced motion.
 */
export default function PracticeStrip({ items }) {
  if (!items?.length) return null
  const row = (copy) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copy || undefined}>
      {items.map((a) => (
        <li key={a.slug} className="flex items-center gap-8 whitespace-nowrap">
          <span>{a.title}</span>
          <span className="text-navy-300">•</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div aria-hidden="true" className="practice-strip overflow-hidden bg-burgundy-700 py-5 font-serif text-xl text-white sm:text-2xl">
      <div className="practice-strip-track flex w-max" style={{ '--strip-duration': `${items.length * 5}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
