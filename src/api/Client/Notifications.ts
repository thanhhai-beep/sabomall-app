import { apiClientWithAuth } from "@util/Api/Client"
import { Info, InfoNotifications } from "@/type/Notifications"

const getNotifications = (params: any) => {
  return apiClientWithAuth.get<any>(`/notification`, {
    params,
  })
}

const getUnreadCountNotifications = () => {
  return apiClientWithAuth.get<any>(`/notification/unread-count`)
}

const postReadNotification = () => {
  return apiClientWithAuth.post(`/notification/mark-as-read`)
}

const updateReadNotification = (id: string) => {
  return apiClientWithAuth.post(`/notification/${id}/mark-as-read`)
}

const getInfoNotification = () => {
  return apiClientWithAuth.get<InfoNotifications[]>(`/notification/users/noti-info`)
}

const updateSettingNotification = (params: Info[]) => {
  return apiClientWithAuth.patch<InfoNotifications>(`/notification/users/noti-info`, params)
}

export const NotificationApi = { getNotifications, getUnreadCountNotifications, postReadNotification, updateReadNotification, getInfoNotification, updateSettingNotification }
