import React, { useMemo, useState } from 'react';
import { Filter, Radio, RotateCcw, Search } from 'lucide-react';
import { smartSearchCargo } from '../utils/smartSearch';
import { getDict } from '../utils/i18n';
import CargoCard from '../components/CargoCard';
import './Dashboard.css';

export default function Dashboard({
  cargos = [],
  channels = [],
  onPushChannelMessage,
  onSelectCargo,
  onDeleteStreamCargo,
  onFilterResetStream,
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

  const handleFilterButtonClick = () => {
    setSearchQuery('');
    if (onFilterResetStream) {
      onFilterResetStream();
    }
  };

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
            className="dashboard__filter-btn"
            onClick={handleFilterButtonClick}
          >
            <Filter size={16} />
            <span>{t.filter || 'Filter'}</span>
          </button>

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
            {t.streamCountLabel} <strong>{totalGeneratedCount}</strong> / 2000 •{' '}
            Kanallar: <strong>{channels.length}</strong>
          </span>
          <span>
            {t.shownLabel} <strong>{filteredCargos.length}</strong>
          </span>
        </div>
      </div>

      {filteredCargos.length === 0 ? (
        <div className="dashboard__empty">
          <p>Yuklar oqimi 0 dan 2000 gacha ketmoqda...</p>
        </div>
      ) : (
        <div className="dashboard__grid">
          {filteredCargos.map((cargo) => (
            <CargoCard
              key={cargo.id}
              cargo={cargo}
              onSelectCargo={onSelectCargo}
              onDeleteStreamCargo={onDeleteStreamCargo}
            />
          ))}
        </div>
      )}
    </section>
  );
}