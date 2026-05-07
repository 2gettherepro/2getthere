'use client';

import { useLang } from '@/contexts/LangContext';
import Reveal from '@/components/RevealOnScroll';

export default function NosotrasPage() {
  const { t } = useLang();

  const values = [1, 2, 3, 4, 5] as const;
  const stats = [1, 2, 3] as const;

  return (
    <div className="page-enter">
      {/* ── ABOUT HERO ── */}
      <section className="about-hero">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">{t('ab_eye')}</div>
            <h1>
              {t('ab_h_a')} <span className="it">{t('ab_h_b')}</span>
            </h1>
          </Reveal>

          <div className="about-split">
            <Reveal>
              <div>
                <p>{t('ab_p1')}</p>
                <p>{t('ab_p2')}</p>
                <p>{t('ab_p3')}</p>
                <a href="#" className="btn btn-primary" style={{ marginTop: 16 }}>
                  {t('ab_cta')} <span className="arr">→</span>
                </a>
              </div>
            </Reveal>
            <Reveal>
              <div className="ph-img" style={{ height: 520 }}>
                <span className="label" style={{ fontFamily: 'var(--mono)' }}>{t('ab_img_lbl')}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ── */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-intro">
            <div>
              <div className="eyebrow">Co-Fundadores</div>
              <h2>
                Las dos manos<br /><span className="it">detrás de la casa.</span>
              </h2>
            </div>
            <p>Dos historias distintas, una misma convicción: el contenido que viene del corazón es el único que dura.</p>
          </Reveal>

          <div className="founders">
            {/* Founder 1 */}
            <Reveal>
              <div className="founder">
                <div className="ph-img" style={{ height: 380, borderRadius: 0 }}>
                  <span className="label" style={{ fontFamily: 'var(--mono)' }}>{t('fd_img_lbl')} 01</span>
                </div>
                <div className="founder-body">
                  <div className="role" style={{ fontFamily: 'var(--mono)' }}>{t('fd_role')}</div>
                  <h3 style={{ fontFamily: 'var(--serif)' }}>
                    {t('fd1_name_a')} <span className="it">{t('fd1_name_b')}</span>
                  </h3>
                  <p>{t('fd1_bio')}</p>
                  <div className="founder-socials">
                    <a href="#" aria-label="Instagram">IG</a>
                    <a href="#" aria-label="TikTok">TT</a>
                    <a href="#" aria-label="YouTube">YT</a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Founder 2 */}
            <Reveal>
              <div className="founder">
                <div className="ph-img" style={{ height: 380, borderRadius: 0 }}>
                  <span className="label" style={{ fontFamily: 'var(--mono)' }}>{t('fd_img_lbl')} 02</span>
                </div>
                <div className="founder-body">
                  <div className="role" style={{ fontFamily: 'var(--mono)' }}>{t('fd2_role')}</div>
                  <h3 style={{ fontFamily: 'var(--serif)' }}>
                    {t('fd2_name_a')} <span className="it">{t('fd2_name_b')}</span>
                  </h3>
                  <p>{t('fd2_bio')}</p>
                  <div className="founder-socials">
                    <a href="#" aria-label="Instagram">IG</a>
                    <a href="#" aria-label="TikTok">TT</a>
                    <a href="#" aria-label="YouTube">YT</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-intro">
            <div>
              <div className="eyebrow">{t('val_eye')}</div>
              <h2>{t('val_h')} <span className="it">{t('val_hi')}</span></h2>
            </div>
            <p>Estos cinco principios deciden qué hacemos, qué publicamos y a quién decimos que sí.</p>
          </Reveal>

          <div className="values">
            {values.map((i) => (
              <Reveal key={i}>
                <div className="value">
                  <div className="vnum" style={{ fontFamily: 'var(--mono)' }}>0{i}</div>
                  <h4 style={{ fontFamily: 'var(--serif)' }}>{t(`v${i}_t`)}</h4>
                  <p>{t(`v${i}_d`)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ── NUMBERS ── */}
          <Reveal>
            <div className="numbers">
              <div className="wrap">
                {stats.map((i) => (
                  <div className="stat" key={i}>
                    <div className="num" style={{ fontFamily: 'var(--serif)' }}>
                      +<em>{t(`nm${i}n`)}</em>
                    </div>
                    <div className="lbl" style={{ fontFamily: 'var(--mono)' }}>{t(`nm${i}l`)}</div>
                    <div className="desc">{t(`nm${i}d`)}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
