'use client';

import Link from 'next/link';
import { useLang } from '@/contexts/LangContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div className="logo" style={{ fontFamily: 'var(--serif)' }}>
              <span className="num">2</span><span>GETTHERE</span>
            </div>
            <p>{t('footer.tag')}</p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--mono)' }}>{t('footer.explore')}</h4>
            <ul>
              <li><Link href="/">{t('nav.home')}</Link></li>
              <li><Link href="/nosotras">{t('nav.about')}</Link></li>
              <li><Link href="/proyectos">{t('nav.projects')}</Link></li>
              <li><Link href="/contacto">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--mono)' }}>{t('footer.pillars')}</h4>
            <ul>
              <li><Link href="/proyectos">BailoTerapia</Link></li>
              <li><Link href="/proyectos">{t('footer.spirit')}</Link></li>
              <li><Link href="/proyectos">{t('footer.growth')}</Link></li>
              <li><Link href="/proyectos">{t('footer.immi')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--mono)' }}>{t('footer.follow')}</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bot">
          <p style={{ fontFamily: 'var(--mono)' }}>
            © 2026 2GETTHERE — {t('footer.rights')}
          </p>
          <p style={{ fontFamily: 'var(--mono)' }}>
            <a href="#">{t('footer.privacy')}</a> · <a href="#">{t('footer.terms')}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
