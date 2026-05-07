'use client';

import { useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import Reveal from '@/components/RevealOnScroll';

export default function ContactoPage() {
  const { t } = useLang();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="contact-hero">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">{t('ct_eye')}</div>
            <h1 style={{ fontSize: 'clamp(56px,7vw,108px)', letterSpacing: '-.035em', lineHeight: '.95', marginTop: 24, maxWidth: '18ch' }}>
              {t('ct_h_a')} <span className="it" style={{ color: 'var(--coral)', fontWeight: 400 }}>{t('ct_h_b')}</span>
            </h1>
            <p style={{ fontSize: 18, maxWidth: 640, marginTop: 24 }}>{t('ct_lead')}</p>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT GRID ── */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          {/* Form */}
          <Reveal>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row">
                <div className="field">
                  <label style={{ fontFamily: 'var(--mono)' }}>{t('ct_name')}</label>
                  <input type="text" name="name" required />
                </div>
                <div className="field">
                  <label style={{ fontFamily: 'var(--mono)' }}>{t('ct_email')}</label>
                  <input type="email" name="email" required />
                </div>
              </div>
              <div className="field">
                <label style={{ fontFamily: 'var(--mono)' }}>{t('ct_topic')}</label>
                <select name="topic" required>
                  <option value="">—</option>
                  <option>{t('ct_topic_o1')}</option>
                  <option>{t('ct_topic_o2')}</option>
                  <option>{t('ct_topic_o3')}</option>
                  <option>{t('ct_topic_o4')}</option>
                  <option>{t('ct_topic_o5')}</option>
                </select>
              </div>
              <div className="field">
                <label style={{ fontFamily: 'var(--mono)' }}>{t('ct_msg')}</label>
                <textarea name="message" required placeholder={t('ct_msg_ph')} />
              </div>
              <button
                type="submit"
                className="btn btn-coral"
                style={{ justifyContent: 'center', width: '100%' }}
              >
                {t('ct_submit')} <span className="arr">→</span>
              </button>
              {success && (
                <div className="form-success show">
                  <span className="check">✓</span>
                  <span>{t('ct_success')}</span>
                </div>
              )}
            </form>
          </Reveal>

          {/* Info cards */}
          <div className="contact-info">
            <Reveal>
              <div className="info-card">
                <div className="k" style={{ fontFamily: 'var(--mono)' }}>{t('ct_info1_k')}</div>
                <div className="v" style={{ fontFamily: 'var(--serif)' }}>
                  {t('ct_info1_v')}<span className="it">{t('ct_info1_vi')}</span>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="info-card">
                <div className="k" style={{ fontFamily: 'var(--mono)' }}>{t('ct_info2_k')}</div>
                <div className="v" style={{ fontFamily: 'var(--serif)' }}>{t('ct_info2_v')}</div>
                <div className="desc">DM nos abre todos los días.</div>
              </div>
            </Reveal>
            <Reveal>
              <div className="info-card dark">
                <div className="k" style={{ fontFamily: 'var(--mono)' }}>{t('ct_info3_k')}</div>
                <div className="v" style={{ fontFamily: 'var(--serif)' }}>{t('ct_info3_v')}</div>
                <div className="desc">{t('ct_info3_d')}</div>
              </div>
            </Reveal>
            <Reveal>
              <div className="info-card">
                <div className="k" style={{ fontFamily: 'var(--mono)' }}>{t('ct_info4_k')}</div>
                <div className="v" style={{ fontFamily: 'var(--serif)' }}>
                  {t('ct_info4_v')} <span className="it">{t('ct_info4_vi')}</span>
                </div>
                <div className="desc">{t('ct_info4_d')}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
