import { profile } from '../data/content'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="font-display flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-mist uppercase link-draw"
        >
          <img
            src={profile.photo}
            alt=""
            className="h-8 w-8 object-cover object-top"
          />
          {profile.name}
        </a>
        <ul className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-display text-xs font-medium tracking-wide text-mist/85 uppercase link-draw sm:text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
