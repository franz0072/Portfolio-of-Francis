import { profile } from '../data/content'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-mist"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          className="hero-drift h-full w-full object-cover object-[center_18%] sm:object-[72%_15%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_22%,rgba(31,111,99,0.28),transparent_48%),linear-gradient(105deg,rgba(10,22,40,0.94)_0%,rgba(10,22,40,0.82)_38%,rgba(10,22,40,0.42)_70%,rgba(10,22,40,0.7)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/45" />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(231,238,244,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(231,238,244,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
        <p className="font-display animate-fade-up mb-4 text-sm font-medium tracking-[0.22em] text-sea-bright uppercase">
          {profile.role}
        </p>
        <h1 className="font-display animate-fade-up-delay-1 max-w-4xl text-[clamp(3rem,12vw,7.5rem)] leading-[0.92] font-extrabold tracking-tight text-mist">
          {profile.name}
        </h1>
        <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-mist/90 sm:text-xl">
          {profile.headline}
        </p>
        <p className="animate-fade-up-delay-3 mt-3 max-w-xl text-base leading-relaxed text-mist/70">
          {profile.summary}
        </p>
        <div className="animate-fade-up-delay-4 mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="font-display inline-flex items-center bg-sea px-6 py-3 text-sm font-semibold tracking-wide text-mist transition hover:bg-sea-bright"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="font-display inline-flex items-center border border-mist/35 px-6 py-3 text-sm font-semibold tracking-wide text-mist transition hover:border-mist hover:bg-mist/5"
          >
            Contact
          </a>
        </div>
        <p className="mt-10 font-display text-xs tracking-[0.18em] text-mist/55 uppercase">
          {profile.location}
        </p>
      </div>
    </section>
  )
}
