"use client"

import { apiSabomini } from "@util/Api/Client"

const register = async (data: any) => {
  return await apiSabomini.post(`sbm/staffs/register`, { ...data })
}

export const AccountApi = {
  register,
}
