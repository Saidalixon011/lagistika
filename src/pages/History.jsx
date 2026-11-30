import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  PackageCheck,
  PhoneCall,
  Search,
  StopCircle,
  Trash2,
  Truck,
  UserCheck,
} from 'lucide-react';
import { smartSearchCargo } from '../utils/smartSearch';
import { getDict } from '../utils/i18n';
import './History.css';

export default function History({
  closedCargos = [],
  onCallCargo,
  onFinishCargo,
  onDeleteHistoryItem,
  onStopHistoryItem,
  lang = 'uz',
}) {
  const t = getDict(lang);
  const [search, setSearch] = useState('');

  const filteredHistory = useMemo(() => {
    return closedCargos.filter((item) => smartSearchCargo(item, search));
  }, [closedCargos, search]);

  return (
    <section className="history-page">
      <div className="page-header">
        <h1 className="page-title">{t.historyTitle}</h1>
      </div>

      <div className="history-stats">
        <div className="history-stat-card">
          <div className="history-stat-icon history-stat-icon--green">
            <PackageCheck size={20} />
          </div>
          <div>
            <span className="history-stat-label">Tarixdagi yuklar</span>
            <strong className="history-stat-value">{closedCargos.length} ta</strong>
          </div>
        </div>
      </div>

      <div className="history-search-bar">
        <Search size={18} className="history-search-icon" />
        <input
          type="text"
          className="history-search-input"
          placeholder="Tarixdan davlat, shahar, telefon yoki yuk bo‘yicha qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredHistory.length === 0 ? (
        <div className="history-empty">
          <p>{t.historyEmpty}</p>
        </div>
      ) : (
        <div className="history-grid">
          {filteredHistory.map((item, idx) => {
            const isConnected = item.status === 'Aloqada';
            const isClosed = item.status === 'Yuk yopildi';
            const isStopped = item.status === 'To‘xtatildi';

            return (
              <article key={`${item.id}-${idx}`} className="history-card">
                <div className="history-card__top">
                  <span
                    className={`history-card__badge ${
                      isClosed
                        ? 'history-card__badge--closed'
                        : isConnected
                        ? 'history-card__badge--contact'
                        : isStopped
                        ? 'history-card__badge--stopped'
                        : ''
                    }`}
                  >
                    <CheckCircle2 size={14} />
                    <span>{item.status || 'Aloqada'}</span>
                  </span>

                  <div className="history-card__top-actions">
                    <button
                      type="button"
                      className="history-card__icon-btn"
                      title="To‘xtatish"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onStopHistoryItem) onStopHistoryItem(item.id);
                      }}
                    >
                      <StopCircle size={15} />
                    </button>

                    <button
                      type="button"
                      className="history-card__icon-btn history-card__icon-btn--delete"
                      title="O‘chirish"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDeleteHistoryItem) onDeleteHistoryItem(item.id);
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <span className="history-card__date">
                  <Clock size={13} />{' '}
                  {item.closedAt ||
                    item.stoppedAt ||
                    item.calledAt ||
                    item.movedToHistoryAt}
                </span>

                <div className="history-card__route">
                  #{item.seqNumber} • {item.fromCountry} ({item.fromCity}) →{' '}
                  {item.toCountry} ({item.toCity})
                </div>

                <div className="history-card__cargo">
                  <Truck size={15} />
                  <span>
                    {item.cargoType} • {item.weight} • {item.transportType}
                  </span>
                </div>

                <div className="history-card__meta">
                  <span>
                    <MapPin size={14} /> {item.channelName}
                  </span>
                  <a
                    href={`tel:${String(item.phone || '').replace(/\s+/g, '')}`}
                    className="history-card__phone-link"
                    onClick={() => {
                      if (onCallCargo) onCallCargo(item.id);
                    }}
                  >
                    <PhoneCall size={14} />
                    <span>{item.phone}</span>
                  </a>
                  {item.handledBy && (
                    <span>
                      <UserCheck size={14} /> Foydalanuvchi:{' '}
                      <strong>{item.handledBy}</strong>
                    </span>
                  )}
                </div>

                <div className="history-card__bottom">
                  <span className="history-card__price">{item.price}</span>

                  {!isClosed && (
                    <button
                      type="button"
                      className="history-card__close-btn"
                      onClick={() => {
                        if (onFinishCargo) onFinishCargo(item.id);
                      }}
                    >
                      Yuk yopildi
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}