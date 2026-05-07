'use client';

import { useLang } from '@/contexts/LangContext';
import Reveal from '@/components/RevealOnScroll';

const PROJECTS = [
  { key: 1, cls: 'p-bailo mvp', glyph: 'D', tag: 'BAILOTERAPIA', flip: false },
  { key: 2, cls: 'p-spirit soon', glyph: 'S', tag: 'ESPIRITUALIDAD', flip: true },
  { key: 3, cls: 'p-growth soon', glyph: 'C', tag: 'CRECIMIENTO', flip: false },
  { key: 4, cls: 'p-immi', glyph: 'I', tag: 'INMIGRANTE', flip: true },
] as const;

export default function ProyectosPage() {
  const { t } = useLang();

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="projects-hero">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">{t('pr_eye')}</div>
            <h1 style={{ fontSize: 'clamp(56px,7vw,108px)', letterSpacing: '-.035em', lineHeight: '.95', marginTop: 24 }}>
              {t('pr_h_a')}<br />
              <span className="it" style={{ color: 'var(--coral)', fontWeight: 400 }}>{t('pr_h_b')}</span>
            </h1>
            <p style={{ fontSize: 18, maxWidth: 640, marginTop: 24 }}>{t('pr_lead')}</p>
          </Reveal>
        </div>
      </section>

      {/* ── PROJECTS LIST ── */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="projects-list">
            {PROJECTS.map(({ key, cls, glyph, tag, flip }) => (
              <Reveal key={key}>
                <article className={`project ${cls}${flip ? ' flip' : ''}`}>
                  <div className="project-art">
                    <span className="glyph" style={{ fontFamily: 'var(--serif)' }}>{glyph}</span>
                    <span className="pi-tag" style={{ fontFamily: 'var(--mono)' }}>{tag}</span>
                  </div>
                  <div className="project-body">
                    <span className="badge" style={{ fontFamily: 'var(--mono)' }}>{t(`pr${key}_badge`)}</span>
                    <h2 style={{ fontFamily: 'var(--serif)' }}>
                      {t(`pr${key}_h_a`)} <span className="it">{t(`pr${key}_h_b`)}</span>
                    </h2>
                    <p>{t(`pr${key}_p`)}</p>

                    <div className="project-meta">
                      <div className="mi">
                        <span className="k" style={{ fontFamily: 'var(--mono)' }}>{t(`pr${key}_k1`)}</span>
                        <span className="v" style={{ fontFamily: 'var(--serif)' }}>{t(`pr${key}_v1`)}</span>
                      </div>
                      <div className="mi">
                        <span className="k" style={{ fontFamily: 'var(--mono)' }}>{t(`pr${key}_k2`)}</span>
                        <span className="v" style={{ fontFamily: 'var(--serif)' }}>{t(`pr${key}_v2`)}</span>
                      </div>
                      <div className="mi">
                        <span className="k" style={{ fontFamily: 'var(--mono)' }}>{t(`pr${key}_k3`)}</span>
                        <span className="v" style={{ fontFamily: 'var(--serif)' }}>{t(`pr${key}_v3`)}</span>
                      </div>
                    </div>

                    <div className="project-channels">
                      <div className="ch ch-ig">
                        <span className="k" style={{ fontFamily: 'var(--mono)' }}>Instagram</span>
                        <span className="v" style={{ fontFamily: 'var(--serif)' }}>{t(`pr${key}_ig`)}</span>
                      </div>
                      <div className="ch ch-pl">
                        <span className="k" style={{ fontFamily: 'var(--mono)' }}>Plataformas</span>
                        <span className="v">{t(`pr${key}_plat`)}</span>
                      </div>
                    </div>

                    <div className="project-cta">
                      <a href="#" className="btn btn-coral">
                        {t(`pr${key}_cta1`)} <span className="arr">→</span>
                      </a>
                      <a href="#" className="btn btn-outline">
                        {t(`pr${key}_cta2`)}
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
