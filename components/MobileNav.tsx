'use client';

import Link from 'next/link';

interface Props {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  pathname: string;
}

export default function MobileNav({ open, onClose, links, pathname }: Props) {
  return (
    <div className={`mobile-nav${open ? ' open' : ''}`}>
      <div className="mobile-nav-head">
        <Link href="/" className="logo" onClick={onClose} style={{ fontFamily: 'var(--serif)' }}>
          <span className="num">2</span><span>GETTHERE</span>
        </Link>
        <button className="menu-btn" style={{ display: 'inline-flex' }} onClick={onClose} aria-label="Close menu">
          ✕
        </button>
      </div>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={pathname === href ? 'active' : ''}
          onClick={onClose}
          style={{ fontFamily: 'var(--serif)' }}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
