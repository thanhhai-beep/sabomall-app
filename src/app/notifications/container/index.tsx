"use client"

import { TabNotifications } from "../section/TabNotifications"

type Props = {
  logged: boolean
}

export const NotificationsContainer: React.FC<Props> = ({ logged }) => {
  return <TabNotifications logged={logged} />
}
