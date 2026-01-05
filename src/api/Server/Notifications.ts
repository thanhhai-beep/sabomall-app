import { apiClientWithAuth } from "@util/Api/Server"

const postNotificationsUser = async () => {
  try {
    return await apiClientWithAuth.post(`/notification/users`)
  } catch (error) {
    return null
  }
}

export const NotificationsApi = {
  postNotificationsUser,
}
