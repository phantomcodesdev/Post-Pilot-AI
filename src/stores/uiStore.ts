import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Modal state
  confirmModal: {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: (() => void) | null;
  };
  openConfirmModal: (title: string, message: string, onConfirm: () => void) => void;
  closeConfirmModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Sidebar
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // Confirm Modal
  confirmModal: { isOpen: false, title: '', message: '', onConfirm: null },
  openConfirmModal: (title, message, onConfirm) =>
    set({ confirmModal: { isOpen: true, title, message, onConfirm } }),
  closeConfirmModal: () =>
    set({ confirmModal: { isOpen: false, title: '', message: '', onConfirm: null } }),
}));
