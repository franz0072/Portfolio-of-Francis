import { profile } from '../data/content'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#080a0e] text-mist"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(91,112,161,0.55) 1px, transparent 1.6px)',
          backgroundSize: '13px 13px',
          maskImage:
            'radial-gradient(ellipse at 57% 48%, black 0%, transparent 48%)',
        }}
      />

      <div className="mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-end px-5 pt-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
        <div className="relative z-10 flex flex-col justify-center pb-8 pt-12 sm:pb-12 lg:py-20">
          <p className="font-display animate-fade-up mb-4 text-sm font-medium tracking-[0.22em] text-sea-bright uppercase">
            {profile.role}
          </p>
          <h1 className="font-display animate-fade-up-delay-1 max-w-4xl text-[clamp(3rem,10vw,7rem)] leading-[0.92] font-extrabold tracking-tight text-mist">
            {profile.name}
          </h1>
          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-mist/90 sm:text-xl">
            {profile.headline}
          </p>
          <p className="animate-fade-up-delay-3 mt-3 max-w-xl text-base leading-relaxed text-mist/70">
            {profile.summary}
          </p>
          <div className="animate-fade-up-delay-4 mt-8 flex flex-wrap items-center gap-4">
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
          <p className="mt-8 font-display text-xs tracking-[0.18em] text-mist/55 uppercase">
            {profile.location}
          </p>
        </div>

        <div className="relative flex min-h-[340px] items-end justify-center sm:min-h-[460px] lg:min-h-[calc(100svh-7rem)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-4/5 bg-[radial-gradient(ellipse_at_55%_45%,rgba(31,111,99,0.2),transparent_68%)]"
          />
          <img
            src="/francis-cutout.png"
            alt={profile.photoAlt}
            className="hero-drift relative z-10 block max-h-[78svh] w-full max-w-[560px] object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#080a0e] to-transparent"
          />
        </div>
      </div>
    </section>
  )
}
