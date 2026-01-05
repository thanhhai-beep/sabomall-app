import { atom } from "recoil"

type IMessage = {
  id: string
  message: string | undefined
}
export const messageNotification = atom<IMessage | undefined>({
  key: "message",
  default: undefined,
})
