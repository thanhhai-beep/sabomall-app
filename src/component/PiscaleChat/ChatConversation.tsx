"use client"

import { TPiscaleConnectInfo } from "./type"
import classNames from "classnames"
import { Dispatch, SetStateAction, useCallback } from "react"
import { PSConversation, PSUIProvider } from "@communi/chat-react"
import { css } from "@emotion/css"

type ChatConversationProps = {
  piscaleConfig?: TPiscaleConnectInfo
  threadId: any
  setThreadId: Dispatch<SetStateAction<any>>
}

function ChatConversation(props: ChatConversationProps) {
  const { threadId, setThreadId, piscaleConfig } = props
  const customConversationToolbarButtons = useCallback(() => {
    return []
  }, [])

  console.log("ps-conversation")
  return (
    <>
      <PSUIProvider className={""}>
        <section>
          <PSConversation
            className={classNames(
              "w-full h-[calc(74dvh)]",
              // `h-[515px]`,
              customConversationClassname
            )}
            threadId={threadId}
            userId={piscaleConfig?.csBotId}
            onThreadChange={(threadId: any) => setThreadId(threadId)}
            renderToolbar={customConversationToolbarButtons}
          />
        </section>
      </PSUIProvider>
    </>
  )
}

export default ChatConversation

const customConversationClassname = css({
  ".conversation-history": {
    background: "white",
  },
  ".message-body-wrapper": {
    ".message-body.mine": {
      ".ps-message-text": {
        backgroundColor: `#377DBD`,
        borderRadius: `12px`,
      },
    },
    ".message-body:not(.mine)": {
      ".ps-message-text": {
        background: `#F2F2F2`,
        borderRadius: `12px`,
      },
    },
  },
})
