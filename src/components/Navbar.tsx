import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onLaunchDrive: () => void;
}

const NAV_LINKS = [
  {label: 'Overview', href: '#overview'},
  {label: 'Design', href: '#design'},
  {label: 'Specs', href: '#specs'},
  {label: 'Configure', href: '#configure'},
];

export function Navbar({onLaunchDrive}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2EC] bg-[#EEF2F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 md:px-10">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#0C0F14] whitespace-nowrap shrink-0"
        >
          Tundra
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#475467]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C0F14] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#0C0F14] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onLaunchDrive}
            className="hidden md:inline-flex min-h-[38px] items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150"
            style={{backgroundColor: 'var(--vehicle-accent)'}}
          >
            Drive in Snow
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE2EC] bg-white text-[#0C0F14] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#DCE2EC] bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#EEF2F7] text-base font-medium text-[#344054] transition-colors hover:text-[#0C0F14]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onLaunchDrive();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md px-4 py-2.5 text-sm font-medium text-white transition-colors"
              style={{backgroundColor: 'var(--vehicle-accent)'}}
            >
              Drive in Snow
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
