import { create } from 'zustand';

// ─── Auth Store ──────────────────────────────────────────────────────────────
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: 'user' | 'provider';
  isPremium: boolean;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isLoggedIn: false,
  login: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
}));

// ─── Bookings Store ───────────────────────────────────────────────────────────
interface Booking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  providerId: string;
  providerName: string;
  date: string;
  time: string;
  address: string;
  price: number;
  status: 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
  notes?: string;
}

interface BookingsState {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string) => void;
}

export const useBookingsStore = create<BookingsState>(set => ({
  bookings: [],
  addBooking: (booking) =>
    set(state => ({ bookings: [...state.bookings, booking] })),
  updateStatus: (id, status) =>
    set(state => ({
      bookings: state.bookings.map(b => b.id === id ? { ...b, status } : b),
    })),
  cancelBooking: (id) =>
    set(state => ({
      bookings: state.bookings.map(b => b.id === id ? { ...b, status: 'cancelled' } : b),
    })),
}));

// ─── Chat Store ───────────────────────────────────────────────────────────────
interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  type: 'text' | 'image' | 'voice' | 'system';
  timestamp: number;
  status: 'sent' | 'delivered' | 'read';
}

interface ChatState {
  messages: Record<string, Message[]>;
  unreadCounts: Record<string, number>;
  addMessage: (chatId: string, message: Message) => void;
  markRead: (chatId: string) => void;
}

export const useChatStore = create<ChatState>(set => ({
  messages: {},
  unreadCounts: {},
  addMessage: (chatId, message) =>
    set(state => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] ?? []), message],
      },
      unreadCounts: {
        ...state.unreadCounts,
        [chatId]: (state.unreadCounts[chatId] ?? 0) + 1,
      },
    })),
  markRead: (chatId) =>
    set(state => ({
      unreadCounts: { ...state.unreadCounts, [chatId]: 0 },
    })),
}));

// ─── UI Store ─────────────────────────────────────────────────────────────────
interface UIState {
  isDarkMode: boolean;
  notificationsEnabled: boolean;
  toggleDarkMode: () => void;
  toggleNotifications: () => void;
}

export const useUIStore = create<UIState>(set => ({
  isDarkMode: false,
  notificationsEnabled: true,
  toggleDarkMode: () => set(s => ({ isDarkMode: !s.isDarkMode })),
  toggleNotifications: () => set(s => ({ notificationsEnabled: !s.notificationsEnabled })),
}));
