import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  driversData as initialDriversData,
  generateUniqueTelegramCargo,
  telegramChannels,
} from '../data/mockData';
import { formatPhone9Digits, VALID_UZ_OPERATORS } from '../utils/smartSearch';
import { getDict } from '../utils/i18n';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  USER: 'nexlog_permanent_user',
  DRIVERS: 'nexlog_permanent_drivers',
  CARGOS: 'nexlog_permanent_cargos',
  SEQ: 'nexlog_permanent_seq',
  HISTORY: 'nexlog_permanent_history',
  THEME: 'nexlog_permanent_theme',
  LANG: 'nexlog_permanent_lang',
};

const MAX_STREAM_CARGOS = 2000;

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function validateDriverLogin(rawName, rawPhone) {
  const cleanedName = String(rawName).trim().replace(/\s+/g, ' ');
  const parts = cleanedName.split(' ').filter(Boolean);

  if (!cleanedName || parts.length < 2) {
    return {
      valid: false,
      field: 'name',
      message: 'Ism va familiyani kamida 2 ta so‘zdan iborat qilib kiriting!',
    };
  }

  const nameRegex = /^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'’ʻ-]+$/;
  for (const part of parts) {
    if (part.length < 2 || !nameRegex.test(part)) {
      return {
        valid: false,
        field: 'name',
        message: 'Faqat harflardan foydalaning!',
      };
    }
  }

  const formattedPhone = formatPhone9Digits(rawPhone);
  const digits = formattedPhone.replace(/\D/g, '');

  if (digits.length !== 9) {
    return {
      valid: false,
      field: 'phone',
      message: 'Telefon raqami aniq 9 ta raqam bo‘lishi kerak!',
    };
  }
  if (!VALID_UZ_OPERATORS.includes(digits.slice(0, 2))) {
    return {
      valid: false,
      field: 'phone',
      message: `Noto‘g‘ri operator kodi (${digits.slice(0, 2)}).`,
    };
  }

  return { valid: true, cleanName: cleanedName, cleanPhone: formattedPhone };
}

export function AppProvider({ children }) {
  const navigate = useNavigate();

  const initialSeq = Number(readStorage(STORAGE_KEYS.SEQ, 0)) || 0;
  const seqRef = useRef(initialSeq);
  const [totalGeneratedCount, setTotalGeneratedCount] = useState(initialSeq);

  const [theme, setTheme] = useState(() =>
    readStorage(STORAGE_KEYS.THEME, 'light') === 'dark' ? 'dark' : 'light'
  );
  const [lang, setLang] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.LANG, 'uz');
    return ['uz', 'ru', 'en'].includes(saved) ? saved : 'uz';
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChannelDrawerOpen, setIsChannelDrawerOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [isLiveStreamActive, setIsLiveStreamActive] = useState(true);

  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(STORAGE_KEYS.USER, null)
  );
  const [drivers, setDrivers] = useState(() =>
    readStorage(STORAGE_KEYS.DRIVERS, initialDriversData)
  );
  const [closedCargos, setClosedCargos] = useState(() =>
    readStorage(STORAGE_KEYS.HISTORY, [])
  );

  const [cargos, setCargos] = useState(() => {
    const savedCargos = readStorage(STORAGE_KEYS.CARGOS, []);
    const savedHistory = readStorage(STORAGE_KEYS.HISTORY, []);
    const historyIds = new Set(savedHistory.map((h) => String(h.id)));
    return Array.isArray(savedCargos)
      ? savedCargos.filter((c) => !historyIds.has(String(c.id)))
      : [];
  });

  const [loginRole, setLoginRole] = useState('driver');
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState({ field: '', message: '' });

  const t = getDict(lang);

  const closedCargosRef = useRef(closedCargos);
  useEffect(() => {
    closedCargosRef.current = closedCargos;
    writeStorage(STORAGE_KEYS.HISTORY, closedCargos);
  }, [closedCargos]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.DRIVERS, drivers);
  }, [drivers]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CARGOS, cargos);
  }, [cargos]);

  useEffect(() => {
    if (currentUser) {
      writeStorage(STORAGE_KEYS.USER, currentUser);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [currentUser]);

  const appendUniqueStreamCargo = (preferredChannelId = null, customText = null) => {
    if (seqRef.current >= MAX_STREAM_CARGOS) return;

    seqRef.current += 1;
    const nextSeq = seqRef.current;
    setTotalGeneratedCount(nextSeq);
    writeStorage(STORAGE_KEYS.SEQ, nextSeq);

    const baseItem = generateUniqueTelegramCargo(nextSeq, preferredChannelId);
    const trimmedCustom = customText && customText.trim() ? customText.trim() : '';
    const cargoId = `tg-cargo-${nextSeq}`;

    const finalCargo = {
      ...baseItem,
      id: cargoId,
      cargoType: trimmedCustom || baseItem.cargoType,
    };

    setCargos((prev) => {
      const historyIds = new Set(
        closedCargosRef.current.map((h) => String(h.id))
      );
      if (historyIds.has(String(cargoId))) return prev;
      const nextList = [finalCargo, ...prev];
      writeStorage(STORAGE_KEYS.CARGOS, nextList);
      return nextList;
    });
  };

  const pushCargoRef = useRef(appendUniqueStreamCargo);
  pushCargoRef.current = appendUniqueStreamCargo;

  useEffect(() => {
    if (!currentUser || !isLiveStreamActive) return;

    const interval = setInterval(() => {
      if (seqRef.current < MAX_STREAM_CARGOS) {
        pushCargoRef.current(null, null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentUser, isLiveStreamActive]);

  const handleFilterResetStream = () => {
    seqRef.current = 0;
    setTotalGeneratedCount(0);
    writeStorage(STORAGE_KEYS.SEQ, 0);
    setCargos([]);
    writeStorage(STORAGE_KEYS.CARGOS, []);
    setIsLiveStreamActive(true);
    toast.info('Filter bosildi: oqim 0 dan 2000 gacha boshlandi');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (loginRole === 'admin') {
      const cleanAdminPhone = formatPhone9Digits(loginPhone);
      const cleanPass = formatPhone9Digits(adminPassword);

      if (!cleanAdminPhone || cleanAdminPhone.replace(/\D/g, '').length < 7) {
        setLoginError({
          field: 'phone',
          message: 'Admin telefon raqamini (+998 ...) kiriting!',
        });
        toast.error('Admin telefon raqamini kiriting!');
        return;
      }

      if (cleanPass !== '00 000 00 00') {
        setLoginError({
          field: 'password',
          message: 'Admin paroli noto‘g‘ri!',
        });
        toast.error('Admin paroli noto‘g‘ri!');
        return;
      }

      setLoginError({ field: '', message: '' });
      setCurrentUser({
        role: 'admin',
        fullName: 'Administrator',
        phone: cleanAdminPhone,
      });
      setLoginName('');
      setLoginPhone('');
      setAdminPassword('');
      toast.success('Admin sifatida tizimga kirdingiz');
      return;
    }

    const check = validateDriverLogin(loginName, loginPhone);
    if (!check.valid) {
      setLoginError({ field: check.field, message: check.message });
      toast.error(check.message);
      return;
    }

    setLoginError({ field: '', message: '' });
    const newDriver = {
      id: Date.now(),
      fullName: check.cleanName,
      phone: check.cleanPhone,
      country: "O'zbekiston",
      region: 'Toshkent',
      city: 'Toshkent shahri',
      truckType: 'Fura / Yuk mashinasi',
      truckNumber: '01 Y 001 AA',
      status: 'Bo‘sh',
      rating: 5.0,
      completedTrips: 0,
      notes: 'Haydovchi sifatida ro‘yxatga qo‘shildi.',
    };

    setDrivers((prev) => [newDriver, ...prev]);
    setCurrentUser({
      id: newDriver.id,
      role: 'driver',
      fullName: check.cleanName,
      phone: check.cleanPhone,
    });
    setLoginName('');
    setLoginPhone('');
    toast.success(`${check.cleanName} tizimga kirdi`);
  };

  const handleConfirmLogout = () => {
    setCurrentUser(null);
    setIsLogoutModalOpen(false);
    setIsSidebarOpen(false);
    toast.info('Tizimdan chiqdingiz');
  };

  const handleConfirmDeleteDriver = () => {
    if (!deleteCandidate) return;
    setDrivers((prev) => prev.filter((item) => item.id !== deleteCandidate.id));
    toast.info(`${deleteCandidate.fullName} ro‘yxatdan o‘chirildi`);
    setDeleteCandidate(null);
  };

  const handleDeleteStreamCargo = (cargoId) => {
    const targetId = String(cargoId);
    setCargos((prev) => {
      const nextList = prev.filter((item) => String(item.id) !== targetId);
      writeStorage(STORAGE_KEYS.CARGOS, nextList);
      return nextList;
    });
    toast.info('Yuk o‘chirildi');
  };

  const handleSelectCargoToHistory = (cargo) => {
    if (!cargo) return;
    const targetId = String(cargo.id);

    const historyItem = {
      ...cargo,
      id: targetId,
      status: cargo.status === 'Aloqada' ? 'Aloqada' : 'Kutilmoqda',
      movedToHistoryAt: new Date().toLocaleString(),
      handledBy: currentUser ? currentUser.fullName : 'Foydalanuvchi',
    };

    setClosedCargos((prev) => {
      const exists = prev.some((h) => String(h.id) === targetId);
      const nextHistory = exists ? prev : [historyItem, ...prev];
      writeStorage(STORAGE_KEYS.HISTORY, nextHistory);
      return nextHistory;
    });

    setCargos((prev) => {
      const nextCargos = prev.filter((item) => String(item.id) !== targetId);
      writeStorage(STORAGE_KEYS.CARGOS, nextCargos);
      return nextCargos;
    });

    toast.info('Yuk Tarixga o‘tkazildi');
    navigate('/history');
  };

  const handleCallInHistory = (cargoId) => {
    const targetId = String(cargoId);
    setClosedCargos((prev) => {
      const nextHistory = prev.map((item) =>
        String(item.id) === targetId && item.status !== 'Yuk yopildi'
          ? {
              ...item,
              status: 'Aloqada',
              calledAt: new Date().toLocaleString(),
            }
          : item
      );
      writeStorage(STORAGE_KEYS.HISTORY, nextHistory);
      return nextHistory;
    });
    toast.info('Aloqada');
  };

  const handleFinishCargoInHistory = (cargoId) => {
    const targetId = String(cargoId);
    setClosedCargos((prev) => {
      const nextHistory = prev.map((item) =>
        String(item.id) === targetId
          ? {
              ...item,
              status: 'Yuk yopildi',
              closedAt: new Date().toLocaleString(),
              closedBy: currentUser ? currentUser.fullName : 'Foydalanuvchi',
            }
          : item
      );
      writeStorage(STORAGE_KEYS.HISTORY, nextHistory);
      return nextHistory;
    });
    toast.success('Yuk yopildi');
  };

  const handleDeleteHistoryItem = (cargoId) => {
    const targetId = String(cargoId);
    setClosedCargos((prev) => {
      const nextHistory = prev.filter((item) => String(item.id) !== targetId);
      writeStorage(STORAGE_KEYS.HISTORY, nextHistory);
      return nextHistory;
    });
    toast.info('Yuk tarixdan o‘chirildi');
  };

  const handleStopHistoryItem = (cargoId) => {
    const targetId = String(cargoId);
    setClosedCargos((prev) => {
      const nextHistory = prev.map((item) =>
        String(item.id) === targetId && item.status !== 'Yuk yopildi'
          ? {
              ...item,
              status: 'To‘xtatildi',
              stoppedAt: new Date().toLocaleString(),
            }
          : item
      );
      writeStorage(STORAGE_KEYS.HISTORY, nextHistory);
      return nextHistory;
    });
    toast.warn('Yuk to‘xtatildi');
  };

  const value = {
    t,
    theme,
    setTheme,
    onToggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    lang,
    setLang,
    onChangeLang: setLang,
    isSidebarOpen,
    setIsSidebarOpen,
    isChannelDrawerOpen,
    setIsChannelDrawerOpen,
    isLogoutModalOpen,
    setIsLogoutModalOpen,
    deleteCandidate,
    setDeleteCandidate,
    isLiveStreamActive,
    setIsLiveStreamActive,
    onToggleLiveStream: () => setIsLiveStreamActive((prev) => !prev),
    currentUser,
    drivers,
    setDrivers,
    cargos,
    setCargos,
    closedCargos,
    setClosedCargos,
    channels: telegramChannels,
    totalGeneratedCount,
    maxStreamCount: MAX_STREAM_CARGOS,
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
    handleSelectCargoToHistory,
    handleCallInHistory,
    handleFinishCargoInHistory,
    handleDeleteStreamCargo,
    handleDeleteHistoryItem,
    handleStopHistoryItem,
    handleFilterResetStream,
    onPushChannelMessage: appendUniqueStreamCargo,
    onRequestDeleteDriver: (driver) => setDeleteCandidate(driver),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}