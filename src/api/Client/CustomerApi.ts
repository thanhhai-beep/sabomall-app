import { apiCbPayClientWithAuth, apiClientWithAuth } from "@util/Api/Client"
import { ICustomer } from "@/type/Customer"

const getCustomer = () => {
  return apiCbPayClientWithAuth.get<ICustomer[]>(`/customer`)
}

const requestOTP = (body: { method: string; phone: string }) => {
  return apiClientWithAuth.post(`/auth/request-otp`, body)
}

const verifyOTP = (body: { method: string; otp: string }) => {
  return apiClientWithAuth.post(`/auth/verify-otp`, body)
}

export const CustomerApi = {
  verifyOTP,
  getCustomer,
  requestOTP,
}
