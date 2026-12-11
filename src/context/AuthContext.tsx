"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { KundliData, calculateKundli } from "@/lib/kundliCalculator";
import { MAIN_ASTROLOGER, Astrologer, AstrologerAvailability } from "@/data/astrologyData";

export interface NotificationPreferences {
  chatAlerts: boolean;
  audioCallAlerts: boolean;
  announcements: boolean;
  emailUpdates: boolean;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  password: string;
  dob?: string;
  tob?: string;
  pob?: string;
  country?: string;
  gender?: "male" | "female" | "other";
  status: "Active" | "Blocked";
  joinedAt: string;
  notificationPrefs: NotificationPreferences;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "astrologer" | "system";
  text: string;
  timestamp: string;
  deliveryStatus?: "sending" | "sent" | "failed";
}

export interface FeedbackEntry {
  id: string;
  sessionId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  moderated?: "Published" | "Hidden";
}

export interface BookingItem {
  id: string;
  astrologerId: string;
  astrologer: Astrologer;
  type: "chat" | "audio";
  status: "Active" | "Completed" | "Missed" | "Rejected" | "Failed";
  scheduledDate: string;
  scheduledTime: string;
  startedAt: string;
  endedAt?: string;
  durationSeconds: number;
  kundliId?: string;
  kundliName?: string;
  notes?: string;
  messages: ChatMessage[];
  feedback?: FeedbackEntry;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  category: "chat" | "audio" | "announcement" | "account";
  read: boolean;
  createdAt: string;
  href?: string;
}

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  description: string;
  attachmentName?: string;
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
  adminReply?: string;
}

export interface AuditLogItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
}

interface RegisterPayload {
  name: string;
  phone: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  astrologer: Astrologer;
  savedKundlis: KundliData[];
  bookings: BookingItem[];
  notifications: AppNotification[];
  unreadNotificationCount: number;
  supportTickets: SupportTicket[];
  feedbackList: FeedbackEntry[];
  auditLogs: AuditLogItem[];
  registeredUsers: User[];
  // Password Auth (No OTP)
  login: (phoneOrEmail: string, password: string, rememberSession?: boolean) => { ok: boolean; error?: string };
  quickDemoLogin: () => void;
  register: (payload: RegisterPayload) => { ok: boolean; error?: string };
  resetPassword: (email: string, newPassword: string) => { ok: boolean; error?: string };
  changePassword: (currentPassword: string, newPassword: string) => { ok: boolean; error?: string };
  updateProfile: (updates: Partial<User>) => void;
  requestAccountDeletion: () => void;
  logout: () => void;
  // Kundli / Birth details
  saveKundli: (kundli: KundliData) => void;
  deleteKundli: (id: string) => void;
  // Single-astrologer consultation lifecycle (Chat & Audio only, zero billing)
  createBooking: (booking: {
    type: "chat" | "audio";
    kundliId?: string;
    kundliName?: string;
    notes?: string;
  }) => BookingItem;
  updateBookingStatus: (id: string, status: BookingItem["status"], durationSeconds?: number) => void;
  appendConsultationMessage: (sessionId: string, message: ChatMessage) => void;
  submitFeedback: (sessionId: string, rating: number, comment: string) => void;
  // Admin operations (Single astrologer)
  updateAstrologer: (updates: Partial<Astrologer>, actor?: string) => void;
  setAstrologerAvailability: (availability: AstrologerAvailability, actor?: string) => void;
  toggleUserBlock: (userId: string) => void;
  moderateFeedback: (feedbackId: string, moderated: "Published" | "Hidden") => void;
  // Notifications & Support
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  broadcastNotification: (title: string, body: string, category?: AppNotification["category"]) => void;
  submitSupportTicket: (ticket: Omit<SupportTicket, "id" | "status" | "createdAt">) => SupportTicket;
  updateTicketStatus: (id: string, status: SupportTicket["status"], adminReply?: string) => void;
  // Modal Controls
  isAuthModalOpen: boolean;
  openAuthModal: (tab?: "login" | "register" | "forgot") => void;
  closeAuthModal: () => void;
  authModalInitialTab: "login" | "register" | "forgot";
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_PREFS: NotificationPreferences = {
  chatAlerts: true,
  audioCallAlerts: true,
  announcements: true,
  emailUpdates: false,
};

const DEFAULT_USER: User = {
  id: "USR-8821",
  name: "Akshay Sharma",
  phone: "+91 98765 43210",
  email: "akshay@example.com",
  password: "Password@123",
  avatar:
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
  dob: "1996-08-15",
  tob: "08:30",
  pob: "New Delhi, Delhi",
  country: "India",
  gender: "male",
  status: "Active",
  joinedAt: "2026-10-12",
  notificationPrefs: DEFAULT_PREFS,
};

const SEED_USERS: User[] = [
  DEFAULT_USER,
  {
    id: "USR-8822",
    name: "Priya Verma",
    phone: "+91 98111 22334",
    email: "priya.verma@example.com",
    password: "Password@123",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    dob: "1998-03-11",
    tob: "14:20",
    pob: "Jaipur, Rajasthan",
    country: "India",
    gender: "female",
    status: "Active",
    joinedAt: "2026-11-04",
    notificationPrefs: DEFAULT_PREFS,
  },
  {
    id: "USR-8823",
    name: "Rohan Kulkarni",
    phone: "+91 97654 32109",
    email: "rohan.k@example.com",
    password: "Password@123",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    dob: "1994-11-28",
    tob: "06:45",
    pob: "Pune, Maharashtra",
    country: "India",
    gender: "male",
    status: "Active",
    joinedAt: "2026-11-18",
    notificationPrefs: DEFAULT_PREFS,
  },
];

const SEED_BOOKINGS: BookingItem[] = [
  {
    id: "SES-9421",
    astrologerId: MAIN_ASTROLOGER.id,
    astrologer: MAIN_ASTROLOGER,
    type: "chat",
    status: "Completed",
    scheduledDate: "28 Nov 2026",
    scheduledTime: "04:30 PM",
    startedAt: "2026-11-28T16:30:00.000Z",
    endedAt: "2026-11-28T16:44:12.000Z",
    durationSeconds: 852,
    kundliName: "Akshay Sharma",
    notes: "Career transition and Rahu Mahadasha consultation",
    createdAt: "2026-11-28T16:30:00.000Z",
    messages: [
      {
        id: "m1",
        sender: "astrologer",
        text: "Namaste Akshay ji! I have reviewed your Janam Kundli. Your 10th house shows steady upward progress.",
        timestamp: "04:30 PM",
        deliveryStatus: "sent",
      },
      {
        id: "m2",
        sender: "user",
        text: "Namaste Guruji, when is a favorable month to switch my job?",
        timestamp: "04:31 PM",
        deliveryStatus: "sent",
      },
      {
        id: "m3",
        sender: "astrologer",
        text: "Between February and April, Jupiter aspects your Karma house favorably. Keep preparing calmly and offer water to Surya every morning.",
        timestamp: "04:33 PM",
        deliveryStatus: "sent",
      },
    ],
    feedback: {
      id: "FDB-101",
      sessionId: "SES-9421",
      userName: "Akshay Sharma",
      rating: 5,
      comment: "Very calm, clear, and practical Vedic guidance without any fear.",
      createdAt: "2026-11-28",
      moderated: "Published",
    },
  },
  {
    id: "SES-9418",
    astrologerId: MAIN_ASTROLOGER.id,
    astrologer: MAIN_ASTROLOGER,
    type: "audio",
    status: "Completed",
    scheduledDate: "24 Nov 2026",
    scheduledTime: "11:15 AM",
    startedAt: "2026-11-24T11:15:00.000Z",
    endedAt: "2026-11-24T11:26:40.000Z",
    durationSeconds: 700,
    kundliName: "Akshay Sharma",
    notes: "Family peace and Saturn transit clarity",
    createdAt: "2026-11-24T11:15:00.000Z",
    messages: [],
  },
  {
    id: "SES-9409",
    astrologerId: MAIN_ASTROLOGER.id,
    astrologer: MAIN_ASTROLOGER,
    type: "audio",
    status: "Missed",
    scheduledDate: "19 Nov 2026",
    scheduledTime: "08:50 PM",
    startedAt: "2026-11-19T20:50:00.000Z",
    durationSeconds: 0,
    kundliName: "Akshay Sharma",
    notes: "Evening call attempt near closing hours",
    createdAt: "2026-11-19T20:50:00.000Z",
    messages: [],
  },
];

const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: "NTF-1",
    title: "Vinod Kumar Joshi is Online",
    body: "Chief Jyotish Vinod Kumar Joshi is now available for one-to-one Chat and Audio consultations.",
    category: "announcement",
    read: false,
    createdAt: "Today, 09:00 AM",
    href: "/astrologer",
  },
  {
    id: "NTF-2",
    title: "Chat Transcript Saved",
    body: "Your completed chat consultation (SES-9421) is saved in Consultation History for read-only review.",
    category: "chat",
    read: false,
    createdAt: "28 Nov, 04:45 PM",
    href: "/bookings",
  },
  {
    id: "NTF-3",
    title: "Birth Details Verified",
    body: "Your birth date, time, and New Delhi coordinates are saved for instant Kundli access during calls.",
    category: "account",
    read: true,
    createdAt: "24 Nov, 10:00 AM",
    href: "/profile",
  },
];

const SEED_TICKETS: SupportTicket[] = [
  {
    id: "SUP-204",
    name: "Akshay Sharma",
    email: "akshay@example.com",
    phone: "+91 98765 43210",
    category: "Birth Details Correction",
    description: "Wanted to confirm if IST daylight adjustment is needed for 1996 birth time.",
    status: "Resolved",
    createdAt: "2026-11-22",
    adminReply: "Confirmed: India Standard Time (+05:30) does not observe daylight saving, so your 08:30 AM birth chart is exact.",
  },
];

const SEED_AUDIT: AuditLogItem[] = [
  {
    id: "AUD-1",
    actor: "Super Admin",
    action: "Set availability to Online",
    target: "Vinod Kumar Joshi (Working Hours 09:00 AM – 09:00 PM IST)",
    createdAt: "Today, 09:00 AM",
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(SEED_USERS);
  const [astrologer, setAstrologer] = useState<Astrologer>(MAIN_ASTROLOGER);
  const [savedKundlis, setSavedKundlis] = useState<KundliData[]>([]);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>(SEED_NOTIFICATIONS);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(SEED_TICKETS);
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>(
    SEED_BOOKINGS.filter((b) => b.feedback).map((b) => b.feedback!)
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(SEED_AUDIT);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<"login" | "register" | "forgot">("login");
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("astrotalk_user_v2");
      const storedUsers = localStorage.getItem("astrotalk_users_v2");
      const storedAstrologer = localStorage.getItem("astrotalk_astrologer_v2");
      const storedKundlis = localStorage.getItem("astrotalk_kundlis_v2");
      const storedBookings = localStorage.getItem("astrotalk_sessions_v2");
      const storedNotifications = localStorage.getItem("astrotalk_notifications_v2");
      const storedTickets = localStorage.getItem("astrotalk_tickets_v2");
      const storedFeedback = localStorage.getItem("astrotalk_feedback_v2");
      const storedAudit = localStorage.getItem("astrotalk_audit_v2");

      if (storedUsers) setRegisteredUsers(JSON.parse(storedUsers));
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(DEFAULT_USER);
        localStorage.setItem("astrotalk_user_v2", JSON.stringify(DEFAULT_USER));
      }

      if (storedAstrologer) {
        setAstrologer(JSON.parse(storedAstrologer));
      }

      if (storedKundlis) {
        setSavedKundlis(JSON.parse(storedKundlis));
      } else {
        const sampleKundli = calculateKundli({
          name: "Akshay Sharma",
          gender: "male",
          dob: "1996-08-15",
          tob: "08:30",
          pob: "New Delhi, Delhi",
        });
        setSavedKundlis([sampleKundli]);
      }

      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      } else {
        setBookings(SEED_BOOKINGS);
      }

      if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
      if (storedTickets) setSupportTickets(JSON.parse(storedTickets));
      if (storedFeedback) setFeedbackList(JSON.parse(storedFeedback));
      if (storedAudit) setAuditLogs(JSON.parse(storedAudit));
    } catch (e) {
      console.warn("Storage initialization fallback", e);
      setUser(DEFAULT_USER);
      setBookings(SEED_BOOKINGS);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (user) {
        localStorage.setItem("astrotalk_user_v2", JSON.stringify(user));
      } else {
        localStorage.removeItem("astrotalk_user_v2");
      }
      localStorage.setItem("astrotalk_users_v2", JSON.stringify(registeredUsers));
      localStorage.setItem("astrotalk_astrologer_v2", JSON.stringify(astrologer));
      localStorage.setItem("astrotalk_kundlis_v2", JSON.stringify(savedKundlis));
      localStorage.setItem("astrotalk_sessions_v2", JSON.stringify(bookings));
      localStorage.setItem("astrotalk_notifications_v2", JSON.stringify(notifications));
      localStorage.setItem("astrotalk_tickets_v2", JSON.stringify(supportTickets));
      localStorage.setItem("astrotalk_feedback_v2", JSON.stringify(feedbackList));
      localStorage.setItem("astrotalk_audit_v2", JSON.stringify(auditLogs));
    } catch (e) {
      console.error("Failed to persist state", e);
    }
  }, [
    user,
    registeredUsers,
    astrologer,
    savedKundlis,
    bookings,
    notifications,
    supportTickets,
    feedbackList,
    auditLogs,
    isInitialized,
  ]);

  const login = (phoneOrEmail: string, password: string) => {
    const query = phoneOrEmail.trim().toLowerCase();
    const matched = registeredUsers.find(
      (u) =>
        u.email.toLowerCase() === query ||
        u.phone.replace(/\s+/g, "").toLowerCase() === query.replace(/\s+/g, "")
    );

    if (matched) {
      if (matched.status === "Blocked") {
        return { ok: false, error: "Your account is currently suspended. Please contact support." };
      }
      if (matched.password !== password) {
        return { ok: false, error: "Incorrect password. Please try again or use Forgot Password." };
      }
      setUser(matched);
      setIsAuthModalOpen(false);
      return { ok: true };
    }

    if (password.length < 6) {
      return { ok: false, error: "No account found. Check your credentials or sign up below." };
    }

    // Allow smooth demo login for newly typed email/mobile with valid password
    const newUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: phoneOrEmail.includes("@") ? phoneOrEmail.split("@")[0] : "Seeker",
      phone: phoneOrEmail.includes("@") ? "+91 98765 00000" : phoneOrEmail,
      email: phoneOrEmail.includes("@") ? phoneOrEmail : `${phoneOrEmail.replace(/\D/g, "")}@example.com`,
      password,
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
      status: "Active",
      joinedAt: new Date().toISOString().split("T")[0],
      notificationPrefs: DEFAULT_PREFS,
    };
    setRegisteredUsers((prev) => [newUser, ...prev]);
    setUser(newUser);
    setIsAuthModalOpen(false);
    return { ok: true };
  };

  const quickDemoLogin = () => {
    setUser(DEFAULT_USER);
    setIsAuthModalOpen(false);
  };

  const register = ({ name, phone, email, password }: RegisterPayload) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\s+/g, "");
    const duplicate = registeredUsers.find(
      (u) =>
        (cleanEmail && u.email.toLowerCase() === cleanEmail) ||
        u.phone.replace(/\s+/g, "") === cleanPhone
    );
    if (duplicate) {
      return { ok: false, error: "An account with this email or mobile number already exists." };
    }

    const newUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      password,
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
      country: "India",
      status: "Active",
      joinedAt: new Date().toISOString().split("T")[0],
      notificationPrefs: DEFAULT_PREFS,
    };

    setRegisteredUsers((prev) => [newUser, ...prev]);
    setUser(newUser);
    setNotifications((prev) => [
      {
        id: `NTF-${Date.now()}`,
        title: "Welcome to Jai Satyguru Jyotish",
        body: `Namaste ${newUser.name}! Your account is ready. Add your birth details anytime for consultations with Vinod Kumar Joshi.`,
        category: "account",
        read: false,
        createdAt: "Just now",
        href: "/profile",
      },
      ...prev,
    ]);
    return { ok: true };
  };

  const resetPassword = (email: string, newPassword: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const found = registeredUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return { ok: false, error: "No registered account found with that email address." };
    }
    setRegisteredUsers((prev) =>
      prev.map((u) => (u.id === found.id ? { ...u, password: newPassword } : u))
    );
    if (user?.id === found.id) {
      setUser({ ...user, password: newPassword });
    }
    return { ok: true };
  };

  const changePassword = (currentPassword: string, newPassword: string) => {
    if (!user) return { ok: false, error: "Please log in first." };
    if (user.password !== currentPassword) {
      return { ok: false, error: "Current password does not match." };
    }
    const updated = { ...user, password: newPassword };
    setUser(updated);
    setRegisteredUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
    return { ok: true };
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    setRegisteredUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
  };

  const requestAccountDeletion = () => {
    if (!user) return;
    setAuditLogs((prev) => [
      {
        id: `AUD-${Date.now()}`,
        actor: user.name,
        action: "Submitted account deletion request",
        target: user.email,
        createdAt: "Just now",
      },
      ...prev,
    ]);
    setUser(null);
  };

  const logout = () => {
    setUser(null);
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

  const createBooking = ({
    type,
    kundliId,
    kundliName,
    notes,
  }: {
    type: "chat" | "audio";
    kundliId?: string;
    kundliName?: string;
    notes?: string;
  }): BookingItem => {
    const now = new Date();
    const newSession: BookingItem = {
      id: `SES-${Math.floor(1000 + Math.random() * 9000)}`,
      astrologerId: astrologer.id,
      astrologer,
      type,
      status: "Active",
      scheduledDate: "Today",
      scheduledTime: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      startedAt: now.toISOString(),
      durationSeconds: 0,
      kundliId,
      kundliName: kundliName || user?.name,
      notes,
      createdAt: now.toISOString(),
      messages:
        type === "chat"
          ? [
              {
                id: `msg-welcome-${Date.now()}`,
                sender: "astrologer",
                text: `Namaste ${user?.name || "ji"}! I am ${astrologer.name}. Your consultation is private and one-to-one. Please share what is on your mind today.`,
                timestamp: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                deliveryStatus: "sent",
              },
            ]
          : [],
    };
    setBookings((prev) => [newSession, ...prev]);
    return newSession;
  };

  const updateBookingStatus = (id: string, status: BookingItem["status"], durationSeconds?: number) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              endedAt: status !== "Active" ? new Date().toISOString() : b.endedAt,
              durationSeconds: durationSeconds !== undefined ? durationSeconds : b.durationSeconds,
            }
          : b
      )
    );
  };

  const appendConsultationMessage = (sessionId: string, message: ChatMessage) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== sessionId) return b;
        const exists = b.messages.some((m) => m.id === message.id);
        return {
          ...b,
          messages: exists
            ? b.messages.map((m) => (m.id === message.id ? message : m))
            : [...b.messages, message],
        };
      })
    );
  };

  const submitFeedback = (sessionId: string, rating: number, comment: string) => {
    const entry: FeedbackEntry = {
      id: `FDB-${Math.floor(100 + Math.random() * 900)}`,
      sessionId,
      userName: user?.name || "Seeker",
      rating,
      comment: comment.trim() || "Helpful consultation.",
      createdAt: new Date().toISOString().split("T")[0],
      moderated: "Published",
    };
    setFeedbackList((prev) => [entry, ...prev]);
    setBookings((prev) =>
      prev.map((b) => (b.id === sessionId ? { ...b, feedback: entry } : b))
    );
  };

  const updateAstrologer = (updates: Partial<Astrologer>, actor = "Super Admin") => {
    setAstrologer((prev) => ({ ...prev, ...updates }));
    setAuditLogs((prev) => [
      {
        id: `AUD-${Date.now()}`,
        actor,
        action: `Updated astrologer profile (${Object.keys(updates).join(", ")})`,
        target: astrologer.name,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
  };

  const setAstrologerAvailability = (availability: AstrologerAvailability, actor = "Super Admin") => {
    const nextAvailableMap: Record<AstrologerAvailability, string> = {
      online: "Available Right Now",
      busy: "Busy — Please check again shortly",
      "on-chat": "Currently in a Chat Session",
      "on-audio": "Currently on an Audio Call",
      offline: `Next available during ${astrologer.workingHours}`,
    };
    setAstrologer((prev) => ({
      ...prev,
      availability,
      nextAvailableTime: nextAvailableMap[availability],
    }));
    setAuditLogs((prev) => [
      {
        id: `AUD-${Date.now()}`,
        actor,
        action: `Changed availability to "${availability}"`,
        target: astrologer.name,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
  };

  const toggleUserBlock = (userId: string) => {
    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" } : u
      )
    );
  };

  const moderateFeedback = (feedbackId: string, moderated: "Published" | "Hidden") => {
    setFeedbackList((prev) =>
      prev.map((f) => (f.id === feedbackId ? { ...f, moderated } : f))
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const broadcastNotification = (
    title: string,
    body: string,
    category: AppNotification["category"] = "announcement"
  ) => {
    setNotifications((prev) => [
      {
        id: `NTF-${Date.now()}`,
        title,
        body,
        category,
        read: false,
        createdAt: "Just now",
      },
      ...prev,
    ]);
  };

  const submitSupportTicket = (ticketData: Omit<SupportTicket, "id" | "status" | "createdAt">) => {
    const newTicket: SupportTicket = {
      ...ticketData,
      id: `SUP-${Math.floor(100 + Math.random() * 900)}`,
      status: "Open",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicketStatus = (id: string, status: SupportTicket["status"], adminReply?: string) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, adminReply: adminReply ?? t.adminReply } : t))
    );
  };

  const openAuthModal = (tab: "login" | "register" | "forgot" = "login") => {
    setAuthModalInitialTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        astrologer,
        savedKundlis,
        bookings,
        notifications,
        unreadNotificationCount,
        supportTickets,
        feedbackList,
        auditLogs,
        registeredUsers,
        login,
        quickDemoLogin,
        register,
        resetPassword,
        changePassword,
        updateProfile,
        requestAccountDeletion,
        logout,
        saveKundli,
        deleteKundli,
        createBooking,
        updateBookingStatus,
        appendConsultationMessage,
        submitFeedback,
        updateAstrologer,
        setAstrologerAvailability,
        toggleUserBlock,
        moderateFeedback,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        broadcastNotification,
        submitSupportTicket,
        updateTicketStatus,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalInitialTab,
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
