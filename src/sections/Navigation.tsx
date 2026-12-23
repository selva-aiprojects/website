import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#services' },
  { label: 'Experience', href: '#resume' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-prof-border/80 bg-white/95 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <a href="#home" className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-prof-blue/25 bg-prof-bg-tertiary font-serif text-sm font-semibold tracking-tight text-prof-blue">SB</span>
          <span className="flex min-w-0 flex-col leading-tight"><span className="whitespace-nowrap text-[13px] font-semibold tracking-tight text-prof-navy sm:text-sm"><span className="sm:hidden">Selvakumar</span><span className="hidden sm:inline">Selvakumar Balakrishnan</span></span><span className="mt-1 text-[9px] text-prof-text-dim sm:text-[10px]">Technology & AI leader</span></span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm text-prof-slate transition hover:text-prof-blue">{link.label}</a>)}
          <a href="#contact" className="text-sm font-semibold text-prof-blue transition hover:text-prof-navy">Get in touch <span aria-hidden="true">↗</span></a>
          <ThemeToggle />
        </div>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <ThemeToggle />
          <button type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-prof-border text-prof-navy">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {open && <div className="absolute inset-x-0 top-[calc(100%+.55rem)] rounded-xl border border-prof-border bg-white p-3 shadow-xl md:hidden">
          {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-medium text-prof-navy hover:bg-prof-bg-tertiary">{link.label}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-prof-blue px-3 py-3 text-center text-sm font-semibold text-white">Get in touch</a>
        </div>}
      </nav>
    </header>
  );
}
