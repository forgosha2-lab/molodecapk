import { create } from 'zustand';

type Screen = 'profile' | 'open-games' | 'private-games' | 'create-game' | 'game';

interface AppStore {
  balance: number;
  currentScreen: Screen;
  playerName: string;
  setBalance: (balance: number) => void;
  addBalance: (amount: number) => void;
  setScreen: (screen: Screen) => void;
  setPlayerName: (name: string) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  balance: 10000,
  currentScreen: 'create-game',
  playerName: 'Игрок',
  setBalance: (balance) => set({ balance }),
  addBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
  setScreen: (screen) => set({ currentScreen: screen }),
  setPlayerName: (name) => set({ playerName: name }),
}));
