"use client"

import { Badge } from "antd"
import classNames from "classnames"
import { map } from "lodash"
import { Link } from "@component/Link"
import { faBoxOpenFull, faCartShopping, faHome, faUser } from "@fortawesome/pro-light-svg-icons"
import { faBell } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetUnreadCountNotifications } from "@/hook/useNotifications"

type Props = {
  activeKey: string
  logged: boolean
}

export const BottomTab: React.FC<Props> = ({ activeKey = "home", logged }) => {
  const { data: dataCountNotifications } = useGetUnreadCountNotifications(logged)
  const menus = [
    {
      title: "Trang chủ",
      icon: faHome,
      url: "/",
      image: "/favicon.ico",
      key: "home",
    },
    {
      title: "Giỏ hàng",
      icon: faCartShopping,
      url: "/cart",
      key: "cart",
    },
    {
      title: "Thông báo",
      icon: faBell,
      url: "/notifications",
      count: dataCountNotifications || 0,
      key: "notifications",
    },
    {
      title: "Đơn hàng",
      icon: faBoxOpenFull,
      url: "/orders",
      key: "orders",
    },
    {
      title: "Tài khoản",
      icon: faUser,
      url: "/profile",
      key: "profile",
    },
  ]

  const handleTrackingOpenNotification = (e: any) => {
    if (e.url === "/notifications") {
      // @ts-ignore: Add google analytics
      window["gtag"]("event", "view_notifications", {
        platform: "mobile_web",
        action: "onClick",
      })
    }
  }

  return (
    <div className="fixed left-0 bottom-0 w-full z-50 h-[60px] md:hidden">
      <div className="grid grid-cols-5 gap-4 bg-white h-full">
        {map(menus, (e) => {
          return (
            <Link onClick={() => handleTrackingOpenNotification(e)} prefetch={false} href={e.url} key={e?.key} className="flex flex-col justify-center items-center gap-1 no-underline">
              <Badge overflowCount={99} count={e?.count} style={{ backgroundColor: "#FF4000", minWidth: "20px", lineHeight: "16px", height: "16px", fontSize: "10px" }}>
                {e.image ? (
                  <img src={e.image} className="w-[24px] h-[24px]" width={"auto"} height={"auto"} alt={""} />
                ) : (
                  <FontAwesomeIcon className={classNames(activeKey == e.key ? "text-primary" : "text-gray_300", "text-[19px]")} icon={e.icon} />
                )}
              </Badge>

              <div className={classNames("text-[10px] leading-4", activeKey == e.key ? "text-primary" : "text-gray_300")}>{e.title}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
