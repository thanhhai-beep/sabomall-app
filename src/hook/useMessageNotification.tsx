import { message } from "antd"
import { uniqueId } from "lodash"
import { useEffect } from "react"
import { useRecoilState } from "recoil"
import { messageNotification as messageState } from "@/recoil"

export const useMessageNotification = () => {
  const [messageApi, contextHolder] = message.useMessage({ top: 50, rtl: true })
  const [messageContent, setMessage] = useRecoilState(messageState)

  const setMessageHandler = (message: string | undefined) => {
    setMessage({
      id: uniqueId("app-message--"),
      message,
    })
  }

  useEffect(() => {
    if (messageContent && messageContent.message) {
      messageApi.open({
        key: "app-message",
        type: "error",
        icon: <></>,
        content: messageContent.message,
        duration: 3,
        style: {
          marginTop: "35vh",
        },
      })
    }
  }, [messageContent, messageApi])

  return {
    messageApi,
    contextHolder,
    setMessage: setMessageHandler,
  }
}
