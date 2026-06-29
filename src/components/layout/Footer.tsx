const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Perks', href: '#perks' },
  { label: 'Contributions', href: '#contributions' },
  { label: 'People', href: '#people' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0f2e1f] text-white">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">

          {/* Brand */}
          <div className="col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/hero/LSPP_logo.png"
                alt="LSPP Logo"
                className="h-8 w-auto brightness-0 invert"
              />
              <span className="font-semibold text-sm leading-tight">
                Leapfrog
                <br />
                <span className="font-normal text-white/60">
                  Student Partnership Program
                </span>
              </span>
            </div>

            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Empowering the next generation of technologists through community,
              mentorship, and real-world experience.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-2">
              Navigate
            </p>

            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/60 hover:text-white transition-colors duration-200 w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social + Contact */}
          <div className="col-span-1 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-2">
              Connect
            </p>

            <a
              href="https://www.lftechnology.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 w-fit"
            >
             https://www.lftechnology.com/
            </a>

            <a
              href="https://www.linkedin.com/company/lftechnology"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 w-fit"
            >
              LinkedIn
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>
            © 2026 Leapfrog Student Partnership Program. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-white/60 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}