"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { KundliData, calculateKundli } from "@/lib/kundliCalculator";
import { ASTROLOGERS, Astrologer } from "@/data/astrologyData";

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  dob?: string;
  tob?: string;
  pob?: string;
  gender?: "male" | "female" | "other";
}

export interface BookingItem {
  id: string;
  astrologerId: string;
  astrologer: Astrologer;
  type: "chat" | "audio";
  status: "Upcoming" | "Active" | "Completed" | "Cancelled";
  scheduledDate: string;
  scheduledTime: string;
  durationMinutes: number;
  totalAmount: number;
  kundliId?: string;
  kundliName?: string;
  notes?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  walletBalance: number;
  savedKundlis: KundliData[];
  bookings: BookingItem[];
  login: (phoneOrEmail: string, name?: string) => void;
  register: (name: string, phone: string, email: string) => void;
  logout: () => void;
  addMoneyToWallet: (amount: number) => void;
  deductWallet: (amount: number) => boolean;
  saveKundli: (kundli: KundliData) => void;
  deleteKundli: (id: string) => void;
  createBooking: (booking: Omit<BookingItem, "id" | "createdAt" | "status">) => BookingItem;
  updateBookingStatus: (id: string, status: BookingItem["status"]) => void;
  isAuthModalOpen: boolean;
  openAuthModal: (tab?: "login" | "register") => void;
  closeAuthModal: () => void;
  authModalInitialTab: "login" | "register";
  isRechargeModalOpen: boolean;
  openRechargeModal: () => void;
  closeRechargeModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_USER: User = {
  id: "USR-8821",
  name: "Akshay Sharma",
  phone: "+91 98765 43210",
  email: "akshay.astro@example.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
  dob: "1996-08-15",
  tob: "08:30",
  pob: "New Delhi, Delhi",
  gender: "male",
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [walletBalance, setWalletBalance] = useState<number>(650);
  const [savedKundlis, setSavedKundlis] = useState<KundliData[]>([]);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<"login" | "register">("login");
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Initialize from LocalStorage or seed defaults
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("astrotalk_user");
      const storedWallet = localStorage.getItem("astrotalk_wallet");
      const storedKundlis = localStorage.getItem("astrotalk_kundlis");
      const storedBookings = localStorage.getItem("astrotalk_bookings");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        // Set default logged in demo user for immediate great paired programming preview
        setUser(DEFAULT_USER);
        localStorage.setItem("astrotalk_user", JSON.stringify(DEFAULT_USER));
      }

      if (storedWallet !== null) {
        setWalletBalance(Number(storedWallet));
      } else {
        localStorage.setItem("astrotalk_wallet", "650");
      }

      if (storedKundlis) {
        setSavedKundlis(JSON.parse(storedKundlis));
      } else {
        // Pre-generate sample Kundli for Akshay
        const sampleKundli = calculateKundli({
          name: "Akshay Sharma",
          gender: "male",
          dob: "1996-08-15",
          tob: "08:30",
          pob: "New Delhi, Delhi"
        });
        setSavedKundlis([sampleKundli]);
        localStorage.setItem("astrotalk_kundlis", JSON.stringify([sampleKundli]));
      }

      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      } else {
        // Pre-seed an upcoming appointment
        const defaultAstrologer = ASTROLOGERS[0];
        const sampleBooking: BookingItem = {
          id: `BOK-9421`,
          astrologerId: defaultAstrologer.id,
          astrologer: defaultAstrologer,
          type: "chat",
          status: "Upcoming",
          scheduledDate: "Today",
          scheduledTime: "04:30 PM",
          durationMinutes: 15,
          totalAmount: 0,
          kundliName: "Akshay Sharma",
          notes: "Career transition and Rahu Mahadasha consultation",
          createdAt: new Date().toISOString()
        };
        setBookings([sampleBooking]);
        localStorage.setItem("astrotalk_bookings", JSON.stringify([sampleBooking]));
      }
    } catch (e) {
      console.warn("Storage access failed, using in-memory state", e);
      setUser(DEFAULT_USER);
    }
    setIsInitialized(true);
  }, []);

  // Save updates to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (user) {
        localStorage.setItem("astrotalk_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("astrotalk_user");
      }
      localStorage.setItem("astrotalk_wallet", walletBalance.toString());
      localStorage.setItem("astrotalk_kundlis", JSON.stringify(savedKundlis));
      localStorage.setItem("astrotalk_bookings", JSON.stringify(bookings));
    } catch (e) {
      console.error("Failed to sync to local storage", e);
    }
  }, [user, walletBalance, savedKundlis, bookings, isInitialized]);

  const login = (phoneOrEmail: string, name?: string) => {
    const newUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name || (phoneOrEmail.includes("@") ? phoneOrEmail.split("@")[0] : "Astro Explorer"),
      phone: phoneOrEmail.includes("@") ? "+91 98765 00000" : phoneOrEmail,
      email: phoneOrEmail.includes("@") ? phoneOrEmail : `${phoneOrEmail.replace(/\D/g, "")}@astrotalk.user`,
      avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${name || phoneOrEmail}&backgroundColor=1A1208`,
      dob: "1997-05-20",
      tob: "10:15",
      pob: "Mumbai, Maharashtra",
      gender: "male",
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
  };

  const register = (name: string, phone: string, email: string) => {
    const newUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      email,
      avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${name}&backgroundColor=1A1208`,
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const addMoneyToWallet = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
  };

  const deductWallet = (amount: number): boolean => {
    if (walletBalance >= amount) {
      setWalletBalance((prev) => prev - amount);
      return true;
    }
    return false;
  };

  const saveKundli = (kundli: KundliData) => {
    setSavedKundlis((prev) => {
      const filtered = prev.filter((k) => k.id !== kundli.id);
      return [kundli, ...filtered];
    });
  };

  const deleteKundli = (id: string) => {
    setSavedKundlis((prev) => prev.filter((k) => k.id !== id));
  };

  const createBooking = (bookingData: Omit<BookingItem, "id" | "createdAt" | "status">): BookingItem => {
    const newBooking: BookingItem = {
      ...bookingData,
      id: `BOK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Upcoming",
      createdAt: new Date().toISOString()
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingItem["status"]) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const openAuthModal = (tab: "login" | "register" = "login") => {
    setAuthModalInitialTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const openRechargeModal = () => {
    setIsRechargeModalOpen(true);
  };

  const closeRechargeModal = () => {
    setIsRechargeModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        walletBalance,
        savedKundlis,
        bookings,
        login,
        register,
        logout,
        addMoneyToWallet,
        deductWallet,
        saveKundli,
        deleteKundli,
        createBooking,
        updateBookingStatus,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalInitialTab,
        isRechargeModalOpen,
        openRechargeModal,
        closeRechargeModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
