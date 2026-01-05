import { apiSabominiWithAuth } from "@util/Api/Client"

const getStoreInfo = async () => {
  try {
    return await apiSabominiWithAuth.get<any>(`sapo/profile`)
  } catch (error) {
    return null
  }
}

const updateUser = async (data: any) => {
  try {
    return await apiSabominiWithAuth.post<any>(`users`, data)
  } catch (error) {
    console.log(error)
  }
}

export const SapoStoreApi = {
  getStoreInfo,
  updateUser
}
