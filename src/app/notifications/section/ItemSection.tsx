import classNames from "classnames"
import dayjs from "dayjs"
import "dayjs/locale/vi"
import relativeTime from "dayjs/plugin/relativeTime"
import Link from "next/link"
import { useMemo } from "react"
import { faPaperclip } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useUpdateReadNotification } from "@/hook/useNotifications"
import { IContent } from "@/type/Notifications"

dayjs.extend(relativeTime)
dayjs.locale("vi")

type Props = {
  item: IContent
}

const orderMapping: any = {
  order: {
    ORDER_COMMENT: "status&tab=connect",
    ORDER_CANCELED_MANUAL: "status=CANCELLED",
    ORDER_CANCEL_BY_SYSTEM: "status=CANCELED",
    ORDER_DELIVERING: "status=DELIVERING&tab=tracking",
  },
  tickets: {
    ORDER_CLAIM_NEW: "tickets",
    ORDER_CLAIM_COMMENT: "tickets",
  },
}

const trackingItemMapping: any = {
  ORDER_COMMENT: "view_comment_order",
  ORDER_CANCELED_MANUAL: "view_cancel_order",
  ORDER_CANCEL_BY_SYSTEM: "view_cancel_order",
  ORDER_DELIVERING: "view_delivering_order",
  ORDER_CLAIM_NEW: "view_claim_order",
  ORDER_CLAIM_COMMENT: "view_comment_claim_order",
}

export const ItemSection = ({ item }: Props) => {
  let firstHashProcessed = false
  const { mutate: mutateUpdateRead } = useUpdateReadNotification()

  const handleUpdateRead = (id: string) => {
    if (item?.read) return
    mutateUpdateRead(id)
  }

  const renderLink: any = useMemo(() => {
    if (orderMapping?.order[item?.event]) {
      if (item?.event === "ORDER_CANCEL_BY_SYSTEM") {
        return `/orders/${item?.code}?status=CANCELED&eiOrder=false`
      }
      return `/orders/${item?.code}?${orderMapping.order[item?.event]}`
    }
    if (orderMapping?.tickets[item?.event]) {
      if (item?.event === "ORDER_CLAIM_NEW") {
        return `/tickets/${item?.code}`
      }
      return `/tickets/${item?.code}/comment`
    }
  }, [item])

  const handleTrackingOpenItem = () => {
    // @ts-ignore: Add google analytics
    window["gtag"]("event", trackingItemMapping[item?.event], {
      platform: "mobile_web",
      screen_name: "notification",
      action: "onClick",
    })
  }

  return (
    <Link
      onClick={() => {
        handleUpdateRead(item?.id)
        handleTrackingOpenItem()
      }}
      href={renderLink}
      className="flex gap-3 items-start bg-white p-2  rounded-xl"
    >
      <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
        <img src={item?.image} alt="avatar" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="">
          <span className={classNames(!item?.read ? "text-gray_900" : "text-gray_700", "flex gap-1 items-center text-sm font-medium")}>
            {!item?.read && <div className="w-2 h-2 rounded-full bg-primary"></div>}
            <div>
              {item?.title?.split(/(#\w+)/g).map((part, index) => {
                if (part.startsWith("#")) {
                  return (
                    <span key={index} className="text-purple_100 text-xs">
                      {part}
                    </span>
                  )
                } else {
                  return (
                    <span key={index} className="text-xs">
                      {part}
                    </span>
                  )
                }
              })}
            </div>
          </span>
          <div className="text-gray_700 text-xs break-words leading-5 line-clamp-4 overflow-hidden">
            {item?.link == null ? (
              item?.content.split(/(#\w+)/g).map((part, index) => {
                if (part.startsWith("#") && !firstHashProcessed) {
                  firstHashProcessed = true
                  return (
                    <span key={index} className="text-purple_100">
                      {part}
                    </span>
                  )
                } else {
                  return <span key={index}>{part}</span>
                }
              })
            ) : (
              <span className="flex items-center gap-0.5">
                Có file đính kèm
                <FontAwesomeIcon icon={faPaperclip} />
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <span className=" text-gray_300 text-[10px]">{dayjs(item?.timestamp).format("HH:mm DD-MM-YYYY")}</span>
        </div>
      </div>
    </Link>
  )
}
