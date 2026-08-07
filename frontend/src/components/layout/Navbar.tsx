import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Perks', href: '#perks' },
  { label: 'Insights', href: '#stats' },
  { label: 'Resources', href: '#resources' },
  { label: 'FAQs', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-surface nav-glass border-b border-border-subtle transition-all duration-300 ${
        scrolled ? 'h-16 shadow-md' : 'h-20 shadow-sm'
      }`}
    >
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2">
          <img
  src="/images/logo.png"
  alt="Leapfrog logo"
  className="h-16 w-auto"
/>  
        </div>

        <div className="hidden md:flex items-center gap-8 font-body-md text-body-md">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              className="text-on-surface-variant hover:text-primary transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-border-subtle px-margin-mobile py-4 flex flex-col gap-3">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-on-surface-variant hover:text-primary font-body-md py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}