import { NotificationsContainer } from "./container"
import React, { FC } from "react"
import { checkLogin, isLogged } from "@/middleware/checkLogin"

type Props = {}
const NotificationScreen: FC<Props> = async () => {
  await checkLogin()
  const { logged } = await isLogged()

  return <NotificationsContainer logged={logged} />
}

export default NotificationScreen
