'use client';

import { useLang } from '@/contexts/LangContext';

export default function MarqueeBand() {
  const { tArr } = useLang();
  const words = tArr('mq');
  const doubled = [...words, ...words];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {doubled.map((word, i) => (
          <span key={i} style={{ fontFamily: 'var(--serif)' }}>
            {word}
            {i % 2 === 0
              ? <span className="star">★</span>
              : <span className="dot-m" />
            }
          </span>
        ))}
      </div>
    </div>
  );
}
