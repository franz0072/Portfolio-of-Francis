import { projects } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function Projects() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="projects"
      ref={ref}
      className="reveal border-b border-slate-line bg-mist px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-sea uppercase">
            Projects
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
  Professional Projects & Experience
</h2>

<p className="mt-4 text-lg leading-relaxed text-muted">
  A collection of production Laravel applications where I contributed as a backend developer, along with personal projects built to explore modern full-stack technologies.
</p>
        </div>

        <div className="mt-14">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="border-t border-slate-line py-10 md:py-12"
            >
              <div className="grid gap-4 md:grid-cols-[100px_minmax(0,1fr)] md:gap-10">
                <p className="font-display text-sm tracking-[0.16em] text-muted uppercase">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {project.name}
                    </h3>
                    <span className="font-display text-sm text-brass">
                      {project.tag}
                    </span>
                  </div>
                  <p className="font-display mt-2 text-base font-medium text-sea sm:text-lg">
                    {project.title}
                  </p>
                  <p className="mt-1 text-sm tracking-wide text-muted">
                    Role: {project.role}
                  </p>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/80 sm:text-lg">
                    {project.description}
                  </p>

                  <ul className="mt-6 max-w-3xl space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-base leading-relaxed text-ink/80"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sea"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-display border border-slate-line bg-paper/80 px-2.5 py-1 text-xs tracking-wide text-ink/75"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
