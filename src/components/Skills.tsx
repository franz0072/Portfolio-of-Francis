import { education, skills } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className="reveal border-b border-slate-line bg-paper px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-sea uppercase">
            Skills
          </p>

          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Technical Skills
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-muted">
            Experienced in Laravel backend development, REST APIs, payment
            gateway integrations, CMS migration, and modern web technologies.
            Currently expanding my expertise in React, TypeScript, Tailwind CSS,
            Docker, and AWS.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Backend */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea uppercase">
              Backend
            </h3>

            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.backend.map((skill) => (
                <li
                  key={skill}
                  className="font-display border border-slate-line bg-mist/60 px-3 py-2 text-sm text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Frontend */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea uppercase">
              Frontend
            </h3>

            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.frontend.map((skill) => (
                <li
                  key={skill}
                  className="font-display border border-slate-line bg-mist/60 px-3 py-2 text-sm text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Database */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea uppercase">
              Database
            </h3>

            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.database.map((skill) => (
                <li
                  key={skill}
                  className="font-display border border-slate-line bg-mist/60 px-3 py-2 text-sm text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea uppercase">
              Tools
            </h3>

            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.tools.map((skill) => (
                <li
                  key={skill}
                  className="font-display border border-slate-line bg-mist/60 px-3 py-2 text-sm text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Learning */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-brass uppercase">
              Currently Learning
            </h3>

            <ul className="mt-5 flex flex-wrap gap-3">
              {skills.currentlyLearning.map((skill) => (
                <li
                  key={skill}
                  className="font-display border border-brass/35 bg-brass/8 px-3 py-2 text-sm text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-sea uppercase">
              Education
            </h3>

            <ul className="mt-5 space-y-5">
              {education.map((item) => (
                <li key={item.degree}>
                  <p className="font-display text-lg font-semibold text-ink">
                    {item.degree}
                  </p>

                  <p className="text-muted">{item.school}</p>

                  <p className="text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}