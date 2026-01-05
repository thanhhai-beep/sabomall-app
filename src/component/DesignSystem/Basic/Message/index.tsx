"use client"

import { ConfigProvider, message } from "antd"
import { FC, useEffect } from "react"

type Props = {
  content: string
  marginTop?: string
  contentBg?: string
  colorText?: string
}

export const Message: FC<Props> = ({ content, marginTop = "35vh", contentBg = "#333333", colorText = "#FFFFFF" }) => {
  const [messageApi, contextHolder] = message.useMessage({ maxCount: 1, top: 50, rtl: true })
  useEffect(() => {
    if (content) {
      messageApi.open({
        type: "error",
        icon: <></>,
        content,
        duration: 3,
        style: {
          marginTop,
        },
      })
    }
  }, [content, marginTop, messageApi])

  return (
    <ConfigProvider
      theme={{
        components: {
          Message: {
            contentBg,
            colorText,
          },
        },
      }}
    >
      {contextHolder}
    </ConfigProvider>
  )
}
