'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import Reveal from '@/components/RevealOnScroll';
import MarqueeBand from '@/components/Marquee';

export default function HomePage() {
  const { t } = useLang();
  const [newsSuccess, setNewsSuccess] = useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsSuccess(true);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow reveal">{t('h_eyebrow')}</div>
            <h1>
              <span className="word">{t('h_w1')}</span>{' '}
              <span className="word">{t('h_w2')}</span><br />
              <span className="word accent">{t('h_w3')}</span>
            </h1>
            <p className="hero-sub">{t('h_sub')}</p>
            <div className="hero-cta">
              <Link href="/contacto" className="btn btn-coral">
                {t('h_cta1')} <span className="arr">→</span>
              </Link>
              <Link href="/proyectos" className="btn btn-outline">
                {t('h_cta2')}
              </Link>
            </div>
            <div className="hero-meta">
              <div>
                <div className="num"><em>{t('h_m1n')}</em></div>
                <div className="lbl" style={{ fontFamily: 'var(--mono)' }}>{t('h_m1l')}</div>
              </div>
              <div>
                <div className="num"><em>{t('h_m2n')}</em></div>
                <div className="lbl" style={{ fontFamily: 'var(--mono)' }}>{t('h_m2l')}</div>
              </div>
              <div>
                <div className="num"><em>{t('h_m3n')}</em></div>
                <div className="lbl" style={{ fontFamily: 'var(--mono)' }}>{t('h_m3l')}</div>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="hero-visual">
            <div className="hv-card hv-main">
              <div className="hv-tag" style={{ fontFamily: 'var(--mono)' }}>{t('hv_tag')}</div>
            </div>
            <div className="hv-card hv-card-2">
              <div className="ph" style={{ fontFamily: 'var(--mono)' }}>{t('hv_card2_ph')}</div>
              <div className="t" style={{ fontFamily: 'var(--serif)' }}>{t('hv_card2_t')}</div>
            </div>
            <div className="hv-card hv-card-3">
              <div>
                <div className="label" style={{ fontFamily: 'var(--mono)' }}>{t('hv_card3_label')}</div>
                <div className="quote" style={{ fontFamily: 'var(--serif)' }}>{t('hv_card3_quote')}</div>
              </div>
              <div className="by" style={{ fontFamily: 'var(--mono)' }}>{t('hv_card3_by')}</div>
            </div>
            <div className="hv-sticker">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text fontFamily="var(--mono)" fontSize="9" fill="#1A1A2E" letterSpacing="2">
                  <textPath href="#circ">{t('hv_sticker')}</textPath>
                </text>
              </svg>
              <span className="center" style={{ fontFamily: 'var(--serif)' }}>{t('hv_sticker_c')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <MarqueeBand />

      {/* ── PILLARS ── */}
      <section>
        <div className="wrap">
          <Reveal className="section-intro">
            <div>
              <div className="eyebrow">{t('pi_eyebrow')}</div>
              <h2>{t('pi_h')} <span className="it">{t('pi_h2')}</span></h2>
            </div>
            <p>{t('pi_lead')}</p>
          </Reveal>

          <div className="pillars">
            {([1, 2, 3] as const).map((n) => (
              <Reveal key={n}>
                <div className={`pillar p${n}`}>
                  <div className="pillar-num">
                    0{n} / {n === 1 ? 'BAILOTERAPIA' : n === 2 ? 'ESPIRITUALIDAD' : 'CRECIMIENTO'}
                  </div>
                  <div className="pillar-glyph">
                    {n === 1 ? '💃' : n === 2 ? '🙏' : '🚀'}
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)' }}>
                    {t(`p${n}_title_a`)} <span className="it">{t(`p${n}_title_b`)}</span>.
                  </h3>
                  <p>{t(`p${n}_desc`)}</p>
                  <div className="pillar-art" />
                  <Link href="/proyectos" className="pillar-cta">
                    {t('p_cta')} <span>→</span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE BAND ── */}
      <section className="quote-band">
        <Reveal>
          <div className="wrap">
            <div className="mark" style={{ fontFamily: 'var(--serif)' }}>&ldquo;</div>
            <div>
              <blockquote style={{ fontFamily: 'var(--serif)' }}>
                {t('qb').split(/quien eres|who you are/i).map((part, i, arr) =>
                  i < arr.length - 1
                    ? <>{part}<span className="it">{t('qb').match(/quien eres|who you are/i)?.[0]}</span></>
                    : part
                )}
              </blockquote>
              <cite style={{ fontFamily: 'var(--mono)' }}>{t('qb_cite')}</cite>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── TRAILER ── */}
      <section className="trailer">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">{t('tr_eyebrow')}</div>
            <h2>{t('tr_h')} <span className="it">{t('tr_hi')}</span></h2>
          </Reveal>
          <Reveal>
            <div className="player">
              <div className="play" />
              <div className="meta" style={{ fontFamily: 'var(--mono)' }}>
                <span>● REC</span>
                <span>{t('tr_meta_loc')}</span>
                <span>{t('tr_meta_year')}</span>
              </div>
              <div className="duration" style={{ fontFamily: 'var(--mono)' }}>{t('tr_dur')}</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section>
        <div className="wrap">
          <Reveal className="section-intro">
            <div>
              <div className="eyebrow">{t('ts_eyebrow')}</div>
              <h2>{t('ts_h')} <span className="it">{t('ts_h2')}</span></h2>
            </div>
            <p>{t('ts_lead')}</p>
          </Reveal>

          <div className="tests">
            {([1, 2, 3] as const).map((i) => (
              <Reveal key={i}>
                <div className="test">
                  <div className="stars">★ ★ ★ ★ ★</div>
                  <p className="body">&ldquo;{t(`ts_${i}_body`)}&rdquo;</p>
                  <div className="who">
                    <div className="av" style={{ fontFamily: 'var(--serif)' }}>
                      {t(`ts_${i}_name`).charAt(0)}
                    </div>
                    <div>
                      <div className="n">{t(`ts_${i}_name`)}</div>
                      <div className="c" style={{ fontFamily: 'var(--mono)' }}>{t(`ts_${i}_city`)}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="news">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">{t('nw_eyebrow')}</div>
            <h2>{t('nw_h')} <span className="it">{t('nw_hi')}</span></h2>
            <p>{t('nw_lead')}</p>
            <div className="news-art">
              <div className="stamp" style={{ fontFamily: 'var(--mono)' }}>{t('nw_art_stamp')}</div>
              <div className="lm" style={{ fontFamily: 'var(--serif)' }}>
                {t('nw_art_lm_a')} <span className="it">{t('nw_art_lm_b')}</span>{' '}
                <span className="pdf" style={{ fontFamily: 'var(--mono)' }}>.PDF</span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form className="news-form" onSubmit={handleNewsSubmit}>
              <div className="badge" style={{ fontFamily: 'var(--mono)' }}>{t('nw_badge')}</div>
              <h3 style={{ fontFamily: 'var(--serif)' }}>
                {t('nw_form_h_a')} <span className="it">{t('nw_form_h_b')}</span>
              </h3>
              <p className="lead">{t('nw_form_lead')}</p>
              <div className="field">
                <label style={{ fontFamily: 'var(--mono)' }}>{t('nw_name')}</label>
                <input type="text" name="name" required placeholder="María" />
              </div>
              <div className="field">
                <label style={{ fontFamily: 'var(--mono)' }}>{t('nw_email')}</label>
                <input type="email" name="email" required placeholder="hola@correo.com" />
              </div>
              <button
                type="submit"
                className="btn btn-coral"
                style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
              >
                {t('nw_submit')} <span className="arr">→</span>
              </button>
              {newsSuccess && (
                <div className="form-success show">
                  <span className="check">✓</span>
                  <span>{t('nw_success')}</span>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
