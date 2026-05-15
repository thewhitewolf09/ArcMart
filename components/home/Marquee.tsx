import { MARQUEE_ITEMS } from '@/lib/constants'

export default function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section
      className="bg-navy-deep py-12 border-y border-navy-light/40 overflow-hidden"
      aria-label="Service categories"
      aria-hidden="true"
    >
      <div className="flex">
        <ul
          className="flex items-center gap-0 shrink-0 animate-marquee"
          style={{ willChange: 'transform' }}
        >
          {doubled.map((item, i) => (
            <li key={`${item}-${i}`} className="flex items-center shrink-0">
              <span className="text-sm font-medium text-brand-slate whitespace-nowrap px-6">
                {item}
              </span>
              <span className="text-navy-light text-lg" aria-hidden="true">·</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
