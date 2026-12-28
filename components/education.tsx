import { education, languages } from '@/lib/cv'
import { revealDelay } from '@/lib/reveal'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 pb-16 md:px-10 md:pb-24">
      <div className="grid gap-10 border-t border-border pt-16 md:grid-cols-[220px_1fr]">
        <h2 data-reveal="left" className="text-lg font-semibold uppercase leading-snug tracking-[0.25em]">
          Education
        </h2>
        <div className="flex flex-col gap-10">
          <ul className="flex flex-col">
            {education.map((e, i) => (
              <li
                key={e.title}
                data-reveal
                style={revealDelay(i * 100)}
                className="group grid gap-1 border-b border-border py-5 transition-colors duration-300 first:pt-0 hover:border-primary md:grid-cols-[160px_1fr] md:gap-6"
              >
                <span className="text-sm text-primary">{e.period}</span>
                <div className="flex flex-col gap-1 transition-transform duration-300 ease-out group-hover:translate-x-1">
                  <h3 className="font-medium">{e.title}</h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  {e.detail && <p className="text-sm text-muted-foreground">{e.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div data-reveal className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Languages</span>
            {languages.map((l) => (
              <span key={l} className="text-sm">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
