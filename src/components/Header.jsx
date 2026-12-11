import { useState } from 'react'

const navLinks = [
  { href: '#cbc-overview', label: 'CBC Overview' },
  { href: '#grade-levels', label: 'Grade Levels' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#fees', label: 'Fees' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-lg h-20 flex items-center justify-between gap-lg">
        <a
          href="#"
          className="flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-on-primary shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              eco
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface leading-tight">
              Mavuno School
            </span>
            <span className="font-caption text-caption text-muted">
              Nairobi · CBC Accredited
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm">
          <a
            href="../login/Login.html"
            className="btn-secondary px-md hidden sm:inline-flex"
          >
            Parent Login
          </a>
          <a href="../parent-registration/ParentRegistration.html" className="btn-primary">
            Apply Now
          </a>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline text-on-surface hover:bg-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline bg-surface px-lg py-md flex flex-col gap-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-state-change py-xs"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="../login/Login.html"
            className="btn-secondary mt-xs self-start sm:hidden"
            onClick={() => setMenuOpen(false)}
          >
            Parent Login
          </a>
        </nav>
      )}
    </header>
  )
}

export default Header
