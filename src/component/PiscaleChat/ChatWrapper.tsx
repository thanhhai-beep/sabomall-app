"use client"

import ChatConversation from "./ChatConversation"
import { useGetScreenContextByPathname } from "./hook"
import { TPiscaleConnectInfo } from "./type"
import { Badge, Drawer, Tooltip } from "antd"
import classNames from "classnames"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { PSHelper, useIsInitSuccess, useSelectThread } from "@communi/chat-react"
import { css } from "@emotion/css"
import { faAngleDown, faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type ChatWrapperProps = {
  piscaleConfig?: TPiscaleConnectInfo
}

function ChatWrapper({ piscaleConfig }: ChatWrapperProps) {
  const [openBubbleChat, setOpenBubbleChat] = useState(false)
  const [, setCount] = useState<number>(0)
  const [threadId, setThreadId] = useState<any>("")
  const threadDetail = useSelectThread(threadId)
  const pathname = usePathname()

  const isGotRef = useRef(false)
  const isSuccess = useIsInitSuccess()

  const [tooltipDisabled, setTooltipDisabled] = useState(false)

  useEffect(() => {
    if (isGotRef.current || !isSuccess) return
    isGotRef.current = true
    PSHelper.getDirectThreadIdByUserId(piscaleConfig ? piscaleConfig?.csBotId : "").then((id: any) => {
      if (id) setThreadId(id)
    })
  }, [isSuccess, piscaleConfig])

  useEffect(() => {
    setCount(threadDetail?.unread_count)
  }, [threadDetail])

  const handleOpenBubbleChat = (visible: boolean) => {
    setTooltipDisabled(true)
    setOpenBubbleChat(visible)
  }

  const { screenContextValue, screenSuggestionValue } = useGetScreenContextByPathname()

  useEffect(() => {
    // console.log("screenContextValue founded", screenContextValue)
    PSHelper.updateContextString(threadId, `context:${screenContextValue}`)
  }, [screenContextValue, threadId])

  const [scrollEle, setScrollEle] = useState<any>({})

  useEffect(() => {
    setTimeout(() => {
      setScrollEle({
        body: document.querySelector("body"),
        childrenLayout: document.querySelector(".layout-children"),
      })
    }, 500)
  }, [openBubbleChat])

  useEffect(() => {
    Object.keys(scrollEle).forEach((key: string) => {
      if (openBubbleChat) {
        scrollEle[key]?.classList?.add("chatbox-is-open")
      } else scrollEle[key]?.classList?.remove("chatbox-is-open")
    })
  }, [openBubbleChat, scrollEle])

  useEffect(() => {
    if (pathname && !openBubbleChat && screenSuggestionValue) {
      setTooltipDisabled(false)
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, screenSuggestionValue])

  // if (!threadId) return

  return (
    <>
      <section id="piscale-chatbox" className={classNames("fixed -bottom-5 right-3 z-50", "h-1/6 w-[2%]", "transition-all duration-250")}>
        <div className="absolute right-0 bottom-36">
          <Tooltip
            title={
              screenSuggestionValue && (
                <span className="relative">
                  {screenSuggestionValue}
                  <span className="absolute -top-5 rounded-full shadow-xl bg-gray_50 px-1.5 cursor-pointer" onClick={() => setTooltipDisabled(true)}>
                    <FontAwesomeIcon icon={faXmark} className="text-xs" />
                  </span>
                </span>
              )
            }
            open={!tooltipDisabled && screenSuggestionValue}
            placement="left"
            overlayClassName={classNames(customSuggestTooltip)}
            className="z-50"
            showArrow={false}
            getPopupContainer={(trigger) => trigger?.parentNode as HTMLElement}
          >
            <Badge
              count={threadDetail?.unread_count}
              overflowCount={99}
              // dot={Number(threadDetail?.unread_count) > 0}
              className="rounded-full [&>.ant-badge-dot]:w-[8px] [&>.ant-badge-dot]:h-[8px] [&>.ant-badge-multiple-words]:p-0"
              offset={[-4, 6]}
            >
              <div
                className={classNames("rounded-full h-[48px] w-[48px] bg-white shadow-[0_0_18px_0_#00000040] flex flex-col items-center relative cursor-pointer", "")}
                onClick={() => handleOpenBubbleChat(true)}
              >
                <img src="/piscale-chat/sb_bot_icon_1.svg" alt="chat-icon" className="object-contain h-[48px] w-[48px]" />
                {/* <span className="text-xs absolute -bottom-1.5 text-purple_100 font-medium">Chat</span> */}
              </div>
            </Badge>
          </Tooltip>
        </div>
      </section>
      <Drawer
        id="piscale-conversation"
        className={classNames(chatDrawerCls, "rounded-xl overflow-hidden relative")}
        title={null}
        height={`calc(75dvh)`}
        destroyOnClose
        open={openBubbleChat}
        placement="bottom"
        closeIcon={null}
        onClose={() => setOpenBubbleChat(false)}
        zIndex={50}
      >
        <span
          onClick={() => setOpenBubbleChat(false)}
          className={classNames(
            "flex items-center text-gray_600 text-xs cursor-pointer hover:text-gray_750 leading-[18px]",
            "bg-white rounded-t-md mr-2 z-20",
            "absolute right-0 top-7 w-1/5 flex justify-end"
          )}
        >
          Thu gọn
          <FontAwesomeIcon icon={faAngleDown} className="ml-1" />
        </span>
        <ChatConversation piscaleConfig={piscaleConfig} setThreadId={setThreadId} threadId={threadId} />
      </Drawer>
    </>
  )
}

export default ChatWrapper

const chatDrawerCls = css({
  ".ant-drawer-body": {
    padding: `8px 0`,
    overflow: `hidden`,
  },
})

const customSuggestTooltip = css({
  zIndex: 50,
  ".ant-tooltip-content": {
    ".ant-tooltip-inner": {
      borderRadius: `16px`,
      background: `#ffff`,
      color: `#1A1A1A`,
      padding: `8px 16px`,
    },
  },
  ".ant-tooltip-arrow": {
    ":before": {
      background: `white`,
    },
    ":after": {
      background: `white`,
    },
  },
})
