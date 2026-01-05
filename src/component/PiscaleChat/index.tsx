"use client"

import ChatWrapper from "./ChatWrapper"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { PSChatProvider } from "@communi/chat-react"
import { useFetchPiscaleConnectInfo, usePiscale } from "@/hook/piscale/usePiscale.hook"

type Props = {
  logged: boolean
}

const PiscaleChatBox: React.FC<Props> = ({ logged }) => {
  const pathname = usePathname()

  const { data: piscaleConfig } = useFetchPiscaleConnectInfo(logged)
  const { fetchPiscaleToken, error } = usePiscale(logged)

  const [isRender, setIsRender] = useState(false)

  setTimeout(() => setIsRender(true), 1000)

  if (error || ["/chatbox", "/chat-threads"].includes(pathname)) return

  return (
    <>
      {piscaleConfig && isRender && (
        <PSChatProvider
          appId={piscaleConfig?.appId}
          fetchToken={fetchPiscaleToken}
          i18n={{
            vi: {
              "chat.say_hello_to_start_the_conversation": `Chat với <bold>{{name}}</bold>`,
            },
          }}
        >
          <ChatWrapper piscaleConfig={piscaleConfig} />
        </PSChatProvider>
      )}
    </>
  )
}

export default PiscaleChatBox
