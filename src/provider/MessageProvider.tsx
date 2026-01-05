import { PropsWithChildren } from "react"
import { useMessageNotification } from "@hook/useMessageNotification"

interface Props extends PropsWithChildren {}
export const MessageProvider = (props: Props) => {
  const { contextHolder } = useMessageNotification()

  return (
    <>
      {props.children}
      {contextHolder}
    </>
  )
}
