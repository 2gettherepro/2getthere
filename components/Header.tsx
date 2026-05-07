'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '@/contexts/LangContext';
import MobileNav from './MobileNav';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/nosotras', label: t('nav.about') },
    { href: '/proyectos', label: t('nav.projects') },
    { href: '/contacto', label: t('nav.contact') },
  ];

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap header-inner">
          <Link href="/" className="logo" style={{ fontFamily: 'var(--serif)' }}>
            <span className="num">2</span><span>GETTHERE</span><span className="dot" />
          </Link>

          <nav className="nav">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="header-right">
            <div className="lang-switch" role="group" aria-label="Language">
              <button
                onClick={() => setLang('es')}
                className={lang === 'es' ? 'active' : ''}
              >
                ES
              </button>
              <button
                onClick={() => setLang('en')}
                className={lang === 'en' ? 'active' : ''}
              >
                EN
              </button>
            </div>
            <button
              className="menu-btn"
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        pathname={pathname}
      />
    </>
  );
}
