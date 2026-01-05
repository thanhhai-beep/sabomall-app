import { Metadata } from "next"
import React from "react"
import { BottomTab } from "@/component/BottomTab"
import { isLogged } from "@/middleware/checkLogin"

export const metadata: Metadata = {
  title: "Thông báo",
  description: "",
}

type Props = {
  children?: React.ReactNode
}

export default async function LayoutScreenNotifications({ children }: Props) {
  const { logged } = await isLogged()
  return (
    <div className="notification-layout h-screen overscroll-y-none">
      {children}
      <BottomTab activeKey="notifications" logged={logged} />
    </div>
  )
}
