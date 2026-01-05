import { atom } from "recoil"
import { recoilPersist } from "recoil-persist"

const { persistAtom } = recoilPersist()

export const cartState = atom<any>({
  key: "cartState",
  default: null,
  effects_UNSTABLE: [persistAtom],
})
