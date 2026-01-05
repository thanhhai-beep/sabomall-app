import { atom } from "recoil"

export const saveOtpState = atom<string>({
  key: "saveOtpState",
  default: "",
})
