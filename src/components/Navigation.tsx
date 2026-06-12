'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  { href: '/#market', label: 'Market' },
  { href: '/#gaps', label: 'The gap' },
  { href: '/#playbook', label: 'Playbook' },
  { href: '/#research', label: 'Research' },
];

export function Navigation() {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F6F2EA]/90 dark:bg-[#0E0E0C]/90 backdrop-blur-md rule'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-[15px] text-[#1A1815] dark:text-[#F2EEE5]">
          <span className="font-medium">Pachamama</span>
          <span className="text-[#6B6660] dark:text-[#9B9690] ml-1.5">/ market analysis</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13px] text-[#6B6660] dark:text-[#9B9690] hover:text-[#1A1815] dark:hover:text-[#F2EEE5] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="text-[13px] text-[#6B6660] dark:text-[#9B9690] hover:text-[#1A1815] dark:hover:text-[#F2EEE5]"
          >
            {dark ? '○ Light' : '● Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}
