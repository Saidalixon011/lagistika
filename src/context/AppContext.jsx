import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  buildInitialTelegramCargos,
  driversData as initialDriversData,
  generateUniqueTelegramCargo,
  telegramChannels,
} from '../data/mockData';
import { formatPhone9Digits, VALID_UZ_OPERATORS } from '../utils/smartSearch';
import { getDict } from '../utils/i18n';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  USER: 'logistika_permanent_user',
  DRIVERS: 'logistika_permanent_drivers',
  HISTORY: 'logistika_permanent_history',
  SEQ: 'logistika_permanent_seq',
  THEME: 'logistika_permanent_theme',
  LANG: 'logistika_permanent_lang',
};

const MAX_STREAM_CARGOS = 12000;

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
  const initialSeq = Number(readStorage(STORAGE_KEYS.SEQ, 24)) || 24;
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

  const [selectedCargoId, setSelectedCargoId] = useState(null);
  const [chatInput, setChatInput] = useState('');

  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(STORAGE_KEYS.USER, null)
  );
  const [drivers, setDrivers] = useState(() =>
    readStorage(STORAGE_KEYS.DRIVERS, initialDriversData)
  );
  const [cargos, setCargos] = useState(() =>
    buildInitialTelegramCargos(Math.min(initialSeq, 24))
  );
  const [closedCargos, setClosedCargos] = useState(() =>
    readStorage(STORAGE_KEYS.HISTORY, [])
  );

  const [loginRole, setLoginRole] = useState('driver');
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState({ field: '', message: '' });

  const t = getDict(lang);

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
    writeStorage(STORAGE_KEYS.HISTORY, closedCargos);
  }, [closedCargos]);

  useEffect(() => {
    if (currentUser) {
      writeStorage(STORAGE_KEYS.USER, currentUser);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [currentUser]);

  const appendUniqueStreamCargo = (preferredChannelId = null, customText = null) => {
    seqRef.current += 1;
    const nextSeq = seqRef.current;
    setTotalGeneratedCount(nextSeq);
    writeStorage(STORAGE_KEYS.SEQ, nextSeq);

    const baseItem = generateUniqueTelegramCargo(nextSeq);
    const targetChannel =
      telegramChannels.find((c) => c.id === preferredChannelId) ||
      telegramChannels.find((c) => c.id === baseItem.channelId) ||
      telegramChannels[0];

    const finalCargo = {
      ...baseItem,
      channelId: targetChannel.id,
      channelName: targetChannel.name,
      channelUrl: targetChannel.url,
      cargoType:
        customText && customText.trim()
          ? customText.trim()
          : baseItem.cargoType,
      messages: [
        {
          id: `msg-${nextSeq}-${Date.now()}`,
          sender: 'owner',
          text:
            customText && customText.trim()
              ? customText.trim()
              : baseItem.messages[0].text,
          time: 'Hozir',
        },
      ],
    };

    setCargos((prev) => {
      const updated = [finalCargo, ...prev];
      return updated.length > 500 ? updated.slice(0, 500) : updated;
    });
  };

  useEffect(() => {
    if (!currentUser || !isLiveStreamActive) return;

    const interval = setInterval(() => {
      if (seqRef.current <= MAX_STREAM_CARGOS) {
        appendUniqueStreamCargo(null, null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentUser, isLiveStreamActive]);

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
    setSelectedCargoId(null);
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

  const selectedCargo =
    cargos.find((item) => item.id === selectedCargoId) || null;

  const handleSelectCargo = (cargo) => {
    setSelectedCargoId(cargo.id);
    setChatInput('');
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!selectedCargo || !chatInput.trim()) return;

    const text = chatInput.trim();
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: 'Hozir',
    };
    const replyMsg = {
      id: `r-${Date.now() + 1}`,
      sender: 'owner',
      text: 'Xabaringiz qabul qilindi, yuk bo‘yicha aloqadamiz.',
      time: 'Hozir',
    };

    setCargos((prev) =>
      prev.map((c) =>
        c.id === selectedCargo.id
          ? {
              ...c,
              status: 'Gaplashmoqda',
              messages: [...(c.messages || []), userMsg, replyMsg],
            }
          : c
      )
    );
    setChatInput('');
  };

  const handleCloseCargoToHistory = (cargoToClose) => {
    if (!cargoToClose) return;

    const closedRecord = {
      ...cargoToClose,
      status: 'Yuk yopildi',
      closedAt: new Date().toLocaleString(),
      closedBy: currentUser ? currentUser.fullName : 'Foydalanuvchi',
    };

    setClosedCargos((prev) => [closedRecord, ...prev]);
    setCargos((prev) => prev.filter((item) => item.id !== cargoToClose.id));
    if (selectedCargoId === cargoToClose.id) {
      setSelectedCargoId(null);
    }
    toast.success('Yuk yopildi va Tarix bo‘limiga o‘tkazildi');
    navigate('/history');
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
    selectedCargo,
    setSelectedCargoId,
    onSelectCargo: handleSelectCargo,
    chatInput,
    setChatInput,
    currentUser,
    drivers,
    setDrivers,
    cargos,
    setCargos,
    closedCargos,
    channels: telegramChannels,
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