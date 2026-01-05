import { create } from "zustand"
import { persist, PersistOptions } from "zustand/middleware"

interface AppState {
  interested: boolean
  setInterested: (value: boolean) => void
}

type AppPersist = (config: (set: any, get: any, api: any) => AppState, options: PersistOptions<AppState>) => (set: any, get: any, api: any) => AppState

const appPersist: AppPersist = persist

export const useAppStore = create<AppState>(
  appPersist(
    (set) => ({
      interested: false,
      setInterested: ( value ) => set( { interested: value }),
    }),
    {
      name: "interested",
      getStorage: () => localStorage
    }
  )
)
