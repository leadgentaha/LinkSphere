import { create } from 'zustand';

interface UIState {
  isSearchOpen: boolean;
  isMenuOpen: boolean;
  isAddPersonOpen: boolean;
  isConnectionManagerOpen: boolean;
  selectedPersonId: string | null;
  searchQuery: string;
  currentPage: string;
  
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setAddPersonOpen: (open: boolean) => void;
  setConnectionManagerOpen: (open: boolean) => void;
  setSelectedPersonId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: string) => void;
  toggleSearch: () => void;
  toggleMenu: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isSearchOpen: false,
  isMenuOpen: false,
  isAddPersonOpen: false,
  isConnectionManagerOpen: false,
  selectedPersonId: null,
  searchQuery: '',
  currentPage: 'home',

  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setMenuOpen: (open) => set({ isMenuOpen: open }),
  setAddPersonOpen: (open) => set({ isAddPersonOpen: open }),
  setConnectionManagerOpen: (open) => set({ isConnectionManagerOpen: open }),
  setSelectedPersonId: (id) => set({ selectedPersonId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCurrentPage: (page) => set({ currentPage: page }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
}));
