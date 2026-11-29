import React from 'react';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { getDict } from '../utils/i18n';
import './History.css';

export default function History({ closedCargos = [], lang = 'uz' }) {
  const t = getDict(lang);

  return (
    <section className="history-page">
      <div className="page-header">
        <h1 className="page-title">{t.historyTitle}</h1>
      </div>

      {closedCargos.length === 0 ? (
        <div className="history-empty">
          <p>{t.historyEmpty}</p>
        </div>
      ) : (
        <div className="history-grid">
          {closedCargos.map((item, idx) => (
            <article key={`${item.id}-${idx}`} className="history-card">
              <div className="history-card__top">
                <span className="history-card__badge">
                  <CheckCircle2 size={14} />
                  <span>{t.closeCargo}</span>
                </span>
                <span className="history-card__date">{item.closedAt}</span>
              </div>

              <div className="history-card__route">
                {item.fromCountry} ({item.fromCity}) → {item.toCountry} (
                {item.toCity})
              </div>

              <div className="history-card__meta">
                <span>
                  <MapPin size={14} /> {item.channelName}
                </span>
                <span>
                  <Phone size={14} /> {item.phone}
                </span>
              </div>

              <div className="history-card__price">{item.price}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}