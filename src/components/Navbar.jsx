import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  ExternalLink,
  Globe,
  Menu,
  Moon,
  Radio,
  Send,
  Sun,
  Truck,
  X,
} from 'lucide-react';
import { getDict } from '../utils/i18n';
import './Navbar.css';

const LANG_OPTIONS = [
  {
    code: 'uz',
    label: 'O‘zbekcha',
    short: 'UZ',
    accent: '#0284c7',
    bgSoft: 'rgba(2, 132, 199, 0.14)',
  },
  {
    code: 'ru',
    label: 'Русский',
    short: 'RU',
    accent: '#dc2626',
    bgSoft: 'rgba(220, 38, 38, 0.14)',
  },
  {
    code: 'en',
    label: 'English',
    short: 'EN',
    accent: '#16a34a',
    bgSoft: 'rgba(22, 163, 74, 0.14)',
  },
];

export default function Navbar({
  onToggleSidebar,
  onOpenChannels,
  unreadCount = 0,
  isChannelDrawerOpen,
  onCloseChannels,
  channels = [],
  cargos = [],
  onPushChannelMessage,
  isLiveStreamActive = true,
  onToggleLiveStream,
  totalGeneratedCount = 0,
  theme = 'light',
  onToggleTheme,
  lang = 'uz',
  onChangeLang,
}) {
  const t = getDict(lang);
  const [openedId, setOpenedId] = useState(null);
  const [draft, setDraft] = useState('');
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const activeLangOption =
    LANG_OPTIONS.find((item) => item.code === lang) || LANG_OPTIONS[0];

  const openedChannel = channels.find((c) => c.id === openedId) || null;
  const channelMessages = openedChannel
    ? cargos.filter((c) => c.channelId === openedChannel.id).slice(0, 20)
    : [];

  const handleClose = () => {
    setOpenedId(null);
    onCloseChannels();
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!openedChannel || !draft.trim()) return;
    onPushChannelMessage(openedChannel.id, draft);
    setDraft('');
  };

  const handleSelectLanguage = (code) => {
    if (onChangeLang) onChangeLang(code);
    setIsLangModalOpen(false);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <button
            type="button"
            className="menu-btn"
            onClick={onToggleSidebar}
            aria-label="Menyu"
          >
            <Menu size={22} />
          </button>
          <div className="brand-badge">
            <Truck size={22} className="brand-icon" />
            <span className="brand-title">{t.brand}</span>
          </div>
        </div>

        <div className="navbar-right">
          <button
            type="button"
            className="lang-trigger-btn"
            style={{
              borderColor: activeLangOption.accent,
              backgroundColor: activeLangOption.bgSoft,
            }}
            onClick={() => setIsLangModalOpen(true)}
            aria-label="Tilni tanlash"
          >
            <Globe size={16} style={{ color: activeLangOption.accent }} />
            <span
              className="lang-chip"
              style={{ backgroundColor: activeLangOption.accent }}
            >
              {activeLangOption.short}
            </span>
          </button>

          <button
            type="button"
            className="theme-btn"
            onClick={() => onToggleTheme && onToggleTheme()}
            aria-label="Oq / Qora rejim"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="notif-btn"
            onClick={onOpenChannels}
            aria-label="Telegram kanallar"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notif-badge">{unreadCount}</span>
            )}
          </button>
        </div>
      </header>

      {isLangModalOpen && (
        <div
          className="lang-modal-backdrop"
          onClick={() => setIsLangModalOpen(false)}
        >
          <div
            className="lang-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lang-modal__header">
              <div className="lang-modal__title-wrap">
                <Globe size={20} className="lang-modal__icon" />
                <h3 className="lang-modal__title">Til / Язык / Language</h3>
              </div>
              <button
                type="button"
                className="lang-modal__close"
                onClick={() => setIsLangModalOpen(false)}
                aria-label="Yopish"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lang-modal__list">
              {LANG_OPTIONS.map((item) => {
                const isSelected = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-option-item ${
                      isSelected ? 'lang-option-item--active' : ''
                    }`}
                    style={{
                      borderColor: isSelected ? item.accent : 'var(--border-color)',
                      backgroundColor: isSelected ? item.bgSoft : 'var(--bg-light)',
                    }}
                    onClick={() => handleSelectLanguage(item.code)}
                  >
                    <div className="lang-option-left">
                      <span
                        className="lang-option-badge"
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.short}
                      </span>
                      <span className="lang-option-label">{item.label}</span>
                    </div>

                    {isSelected && (
                      <span
                        className="lang-option-check"
                        style={{ backgroundColor: item.accent }}
                      >
                        <Check size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {isChannelDrawerOpen && (
        <div className="channel-drawer-backdrop" onClick={handleClose}>
          <aside
            className="channel-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="channel-drawer__header">
                <div className="channel-drawer__title-group">
                  {openedChannel && (
                    <button
                      type="button"
                      className="channel-drawer__back"
                      onClick={() => setOpenedId(null)}
                      aria-label="Orqaga"
                    >
                      <ArrowLeft size={18} />
                    </button>
                  )}
                  <h2 className="channel-drawer__title">
                    {openedChannel
                      ? openedChannel.name
                      : `Telegram (${channels.length}) • ${totalGeneratedCount}`}
                  </h2>
                </div>

                <button
                  type="button"
                  className="channel-drawer__close"
                  onClick={handleClose}
                  aria-label="Yopish"
                >
                  <X size={18} />
                </button>
              </div>

              {!openedChannel ? (
                <div className="tg-chat-list">
                  {channels.map((ch) => {
                    const list = cargos.filter((c) => c.channelId === ch.id);
                    const latest = list[0];
                    const preview = latest
                      ? `${latest.fromCountry} (${latest.fromCity}) → ${latest.toCountry} (${latest.toCity}) • ${latest.cargoType}`
                      : ch.lastMessage;

                    return (
                      <div
                        key={ch.id}
                        className="tg-chat-row"
                        onClick={() => setOpenedId(ch.id)}
                      >
                        <div className="tg-avatar">{ch.avatarText}</div>
                        <div className="tg-chat-body">
                          <div className="tg-chat-top">
                            <span className="tg-chat-name">{ch.name}</span>
                            <span className="tg-chat-time">
                              {latest ? latest.timeAgo : ch.time}
                            </span>
                          </div>
                          <div className="tg-chat-bottom">
                            <span className="tg-chat-preview">{preview}</span>
                            <span className="tg-unread-badge">
                              {list.length}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="tg-room" style={{ flex: 1 }}>
                  <div className="tg-room__banner">
                    <a
                      href={openedChannel.url}
                      target="_blank"
                      rel="noreferrer"
                      className="tg-channel-link"
                    >
                      <span>{openedChannel.url}</span>
                      <ExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                      onClick={() => onPushChannelMessage(openedChannel.id, null)}
                    >
                      <Radio size={14} />
                      <span>{t.fetchNow}</span>
                    </button>
                  </div>

                  {channelMessages.map((msg) => (
                    <div key={msg.id} className="tg-msg-bubble">
                      <div className="tg-msg-route">
                        #{msg.seqNumber} • {msg.fromCountry} ({msg.fromCity}) →{' '}
                        {msg.toCountry} ({msg.toCity})
                      </div>
                      <div className="tg-msg-text">
                        {msg.cargoType} • {msg.weight} • {msg.transportType}
                      </div>
                      <div className="tg-msg-meta">
                        <span>
                          {msg.price} • {msg.phone}
                        </span>
                        <span>{msg.timeAgo}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="channel-drawer__actions">
              {openedChannel ? (
                <form className="tg-compose-form" onSubmit={handleSend}>
                  <input
                    type="text"
                    className="tg-compose-input"
                    placeholder="Kanalga xabar yozish..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <button type="submit" className="btn-primary">
                    <Send size={16} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onToggleLiveStream && onToggleLiveStream()}
                >
                  <Radio size={17} />
                  <span>
                    {isLiveStreamActive ? t.pauseStream : t.resumeStream}
                  </span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}