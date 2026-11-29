import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import { routes } from './route/Route';
import { AppProvider, useApp } from './context/AppContext';
import { formatPhone9Digits } from './utils/smartSearch';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function AppShell() {
  const {
    t,
    theme,
    onToggleTheme,
    lang,
    onChangeLang,
    isSidebarOpen,
    setIsSidebarOpen,
    isChannelDrawerOpen,
    setIsChannelDrawerOpen,
    isLogoutModalOpen,
    setIsLogoutModalOpen,
    deleteCandidate,
    setDeleteCandidate,
    isLiveStreamActive,
    onToggleLiveStream,
    selectedCargo,
    setSelectedCargoId,
    chatInput,
    setChatInput,
    currentUser,
    drivers,
    setDrivers,
    cargos,
    setCargos,
    closedCargos,
    channels,
    totalGeneratedCount,
    loginRole,
    setLoginRole,
    loginName,
    setLoginName,
    loginPhone,
    setLoginPhone,
    adminPassword,
    setAdminPassword,
    loginError,
    setLoginError,
    handleLoginSubmit,
    handleConfirmLogout,
    handleConfirmDeleteDriver,
    handleSendChatMessage,
    handleCloseCargoToHistory,
    onPushChannelMessage,
    onRequestDeleteDriver,
  } = useApp();

  return (
    <>
      {!currentUser && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="role-switch">
              <button
                type="button"
                className={`role-switch__btn ${
                  loginRole === 'driver' ? 'role-switch__btn--active' : ''
                }`}
                onClick={() => {
                  setLoginRole('driver');
                  setLoginError({ field: '', message: '' });
                }}
              >
                {t.driverBadge}
              </button>
              <button
                type="button"
                className={`role-switch__btn ${
                  loginRole === 'admin' ? 'role-switch__btn--active' : ''
                }`}
                onClick={() => {
                  setLoginRole('admin');
                  setLoginError({ field: '', message: '' });
                }}
              >
                {t.adminBadge}
              </button>
            </div>

            {loginRole === 'admin' ? (
              <>
                <h2 className="modal-card__title">Admin kirish</h2>
                <p className="modal-card__subtitle">
                  Admin raqami (+998) va parolini kiriting.
                </p>

                <form className="modal-card__form" onSubmit={handleLoginSubmit}>
                  <label className="modal-card__label">
                    Admin telefon raqami
                    <div
                      className={`modal-card__phone-wrap ${
                        loginError.field === 'phone'
                          ? 'modal-card__phone-wrap--error'
                          : ''
                      }`}
                    >
                      <span className="modal-card__prefix">+998</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        className="modal-card__phone-input"
                        placeholder="90 000 00 00"
                        value={loginPhone}
                        onChange={(e) => {
                          setLoginPhone(formatPhone9Digits(e.target.value));
                          if (loginError.field === 'phone') {
                            setLoginError({ field: '', message: '' });
                          }
                        }}
                      />
                    </div>
                    {loginError.field === 'phone' && (
                      <span className="modal-card__error">
                        {loginError.message}
                      </span>
                    )}
                  </label>

                  <label className="modal-card__label">
                    Parol
                    <input
                      type="password"
                      className={`modal-card__input ${
                        loginError.field === 'password'
                          ? 'modal-card__input--error'
                          : ''
                      }`}
                      placeholder="00 000 00 00"
                      value={adminPassword}
                      onChange={(e) => {
                        setAdminPassword(formatPhone9Digits(e.target.value));
                        if (loginError.field === 'password') {
                          setLoginError({ field: '', message: '' });
                        }
                      }}
                    />
                    {loginError.field === 'password' && (
                      <span className="modal-card__error">
                        {loginError.message}
                      </span>
                    )}
                  </label>

                  <button type="submit" className="btn-primary">
                    Admin sifatida kirish
                  </button>

                  <div className="admin-secret-hint">
                    Faqat adminlar uchun: +998 raqam • Parol: 00 000 00 00
                  </div>
                </form>
              </>
            ) : (
              <>
                <h2 className="modal-card__title">Tizimga kirish</h2>
                <p className="modal-card__subtitle">
                  Ism va familiyangizni hamda 9 xonali telefon raqamingizni
                  kiriting.
                </p>

                <form className="modal-card__form" onSubmit={handleLoginSubmit}>
                  <label className="modal-card__label">
                    Ism va Familiya
                    <input
                      type="text"
                      className={`modal-card__input ${
                        loginError.field === 'name'
                          ? 'modal-card__input--error'
                          : ''
                      }`}
                      placeholder="Masalan: Sardorbek Aliyev"
                      value={loginName}
                      onChange={(e) => {
                        setLoginName(e.target.value);
                        if (loginError.field === 'name') {
                          setLoginError({ field: '', message: '' });
                        }
                      }}
                    />
                    {loginError.field === 'name' && (
                      <span className="modal-card__error">
                        {loginError.message}
                      </span>
                    )}
                  </label>

                  <label className="modal-card__label">
                    Telefon raqami (9 ta raqam)
                    <div
                      className={`modal-card__phone-wrap ${
                        loginError.field === 'phone'
                          ? 'modal-card__phone-wrap--error'
                          : ''
                      }`}
                    >
                      <span className="modal-card__prefix">+998</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        className="modal-card__phone-input"
                        placeholder="90 123 45 67"
                        value={loginPhone}
                        onChange={(e) => {
                          setLoginPhone(formatPhone9Digits(e.target.value));
                          if (loginError.field === 'phone') {
                            setLoginError({ field: '', message: '' });
                          }
                        }}
                      />
                    </div>
                    {loginError.field === 'phone' && (
                      <span className="modal-card__error">
                        {loginError.message}
                      </span>
                    )}
                  </label>

                  <button type="submit" className="btn-primary">
                    Kirish
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {selectedCargo && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCargoId(null)}
        >
          <div
            className="modal-card cargo-chat-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cargo-chat-modal__top">
              <div>
                <h2 className="modal-card__title">
                  {selectedCargo.fromCountry} ({selectedCargo.fromCity}) →{' '}
                  {selectedCargo.toCountry} ({selectedCargo.toCity})
                </h2>
                <p className="modal-card__subtitle" style={{ marginBottom: 0 }}>
                  {selectedCargo.channelName} • {selectedCargo.phone}
                </p>
              </div>
              <span className="chat-status-pill">
                {selectedCargo.status === 'Gaplashmoqda'
                  ? t.talking
                  : t.connected}
              </span>
            </div>

            <div className="cargo-chat-box">
              {(selectedCargo.messages || []).map((msg) => (
                <div
                  key={msg.id}
                  className={`cargo-chat-msg ${
                    msg.sender === 'user' ? 'cargo-chat-msg--me' : ''
                  }`}
                >
                  <div>{msg.text}</div>
                  <span className="cargo-chat-msg__time">{msg.time}</span>
                </div>
              ))}
            </div>

            <form className="cargo-chat-form" onSubmit={handleSendChatMessage}>
              <input
                type="text"
                className="modal-card__input"
                placeholder={t.chatPlaceholder}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button type="submit" className="btn-primary">
                {t.send}
              </button>
            </form>

            <div className="modal-card__actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedCargoId(null)}
              >
                {t.close}
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => handleCloseCargoToHistory(selectedCargo)}
              >
                {t.closeCargo}
              </button>
            </div>
          </div>
        </div>
      )}

      {isLogoutModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsLogoutModalOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-card__title">{t.logout}</h2>
            <p className="modal-card__subtitle">
              Haqiqatan ham tizimdan chiqmoqchimisiz?
            </p>
            <div className="modal-card__actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setIsLogoutModalOpen(false)}
              >
                Yo‘q
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleConfirmLogout}
              >
                Ha
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteCandidate && (
        <div
          className="modal-backdrop"
          onClick={() => setDeleteCandidate(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-card__title">O‘chirishni tasdiqlash</h2>
            <p className="modal-card__subtitle">
              <strong>{deleteCandidate.fullName}</strong> ni ro‘yxatdan
              o‘chirasizmi?
            </p>
            <div className="modal-card__actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setDeleteCandidate(null)}
              >
                Yo‘q
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleConfirmDeleteDriver}
              >
                Ha
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="app-layout">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          currentUser={currentUser}
          onRequestLogout={() => setIsLogoutModalOpen(true)}
          lang={lang}
          historyCount={closedCargos.length}
        />

        <div className="main-content">
          <Navbar
            onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
            onOpenChannels={() => setIsChannelDrawerOpen(true)}
            unreadCount={cargos.length}
            isChannelDrawerOpen={isChannelDrawerOpen}
            onCloseChannels={() => setIsChannelDrawerOpen(false)}
            channels={channels}
            cargos={cargos}
            onPushChannelMessage={onPushChannelMessage}
            isLiveStreamActive={isLiveStreamActive}
            onToggleLiveStream={onToggleLiveStream}
            totalGeneratedCount={totalGeneratedCount}
            theme={theme}
            onToggleTheme={onToggleTheme}
            lang={lang}
            onChangeLang={onChangeLang}
          />

          <main className="page-container">
            <Routes>
              {routes.map((route) => (
                <Route
                  key={route.id}
                  path={route.path}
                  element={React.cloneElement(route.element, {
                    cargos,
                    setCargos,
                    closedCargos,
                    drivers,
                    setDrivers,
                    channels,
                    currentUser,
                    lang,
                    theme,
                    totalGeneratedCount,
                    onSelectCargo: (cargo) => {
                      setSelectedCargoId(cargo.id);
                      setChatInput('');
                    },
                    onPushChannelMessage,
                    onRequestDeleteDriver,
                    isLiveStreamActive,
                    onToggleLiveStream,
                  })}
                />
              ))}
            </Routes>
          </main>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;