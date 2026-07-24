import { experience } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function Experience() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="work"
      ref={ref}
      className="reveal border-b border-slate-line bg-paper px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-sea uppercase">
            Experience
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Two companies. Deep Laravel delivery.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            From school sites to marketplace APIs, Bagisto catalogs, map UIs,
            and CMS migrations — shipping readable PHP in real teams.
          </p>
        </div>

        <div className="mt-14 space-y-12">
          {experience.map((job) => (
            <article
              key={job.company}
              className="grid gap-6 border-t border-slate-line pt-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {job.title}
                </h3>
                <p className="mt-2 text-muted">
                  {job.company} · {job.place}
                </p>
                <p className="font-display mt-3 text-sm tracking-wide text-sea">
                  {job.period}
                </p>
              </div>
              <ul className="space-y-3 text-base leading-relaxed text-ink/85">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sea"
                      aria-hidden
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
