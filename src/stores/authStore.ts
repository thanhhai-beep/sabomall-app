import { create } from "zustand"

interface AuthState {
  skipLogin: boolean
  setSkipLogin: (value: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  skipLogin: false,
  setSkipLogin: (value) => set(() => ({ skipLogin: value }))
}))
