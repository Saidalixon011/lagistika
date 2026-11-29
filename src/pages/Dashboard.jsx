import React, { useMemo, useState } from 'react';
import { Radio, RotateCcw, Search } from 'lucide-react';
import { smartSearchCargo } from '../utils/smartSearch';
import { getDict } from '../utils/i18n';
import CargoCard from '../components/CargoCard';
import './Dashboard.css';

export default function Dashboard({
  cargos = [],
  onPushChannelMessage,
  onSelectCargo,
  isLiveStreamActive = true,
  onToggleLiveStream,
  totalGeneratedCount = 0,
  lang = 'uz',
}) {
  const t = getDict(lang);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCargos = useMemo(() => {
    return cargos.filter((cargo) => smartSearchCargo(cargo, searchQuery));
  }, [cargos, searchQuery]);

  return (
    <section className="dashboard">
      <div className="page-header">
        <h1 className="page-title">{t.dashboardTitle}</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => onToggleLiveStream && onToggleLiveStream()}
          >
            <Radio size={17} />
            <span>{isLiveStreamActive ? t.pauseStream : t.resumeStream}</span>
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              onPushChannelMessage && onPushChannelMessage(null, null)
            }
          >
            <Radio size={18} />
            <span>{t.fetchNow}</span>
          </button>
        </div>
      </div>

      <div className="dashboard__controls">
        <div className="dashboard__search-row">
          <div className="dashboard__search-box">
            <Search size={18} className="dashboard__search-icon" />
            <input
              type="text"
              className="dashboard__search-input"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="btn-outline"
            onClick={() => setSearchQuery('')}
          >
            <RotateCcw size={16} />
            <span>{t.clear}</span>
          </button>
        </div>

        <div className="dashboard__hint">
          <span>
            {t.streamCountLabel} <strong>{totalGeneratedCount}</strong> (10,000+
            unikal yuk)
          </span>
          <span>
            {t.shownLabel} <strong>{filteredCargos.length}</strong>
          </span>
        </div>
      </div>

      {filteredCargos.length === 0 ? (
        <div className="dashboard__empty">
          <p>{t.noCargos}</p>
        </div>
      ) : (
        <div className="dashboard__grid">
          {filteredCargos.map((cargo) => (
            <CargoCard
              key={cargo.id}
              cargo={cargo}
              onSelectCargo={onSelectCargo}
              talkingLabel={t.talking}
            />
          ))}
        </div>
      )}
    </section>
  );
}