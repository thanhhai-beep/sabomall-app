import { atom } from "recoil"
import { localStore } from "@util/LocalStore"

export const currencyCartConfirm = atom<string>({
  key: "cartConfirm.currency",
  default: localStore.getItem("latestPaymentMethod") ?? "VND",
})
