import { profile } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-mist/10 bg-ink-soft px-5 py-8 text-mist/55 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm tracking-wide">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-sm">{profile.location}</p>
      </div>
    </footer>
  )
}
