import { AccessToken } from "@type/AccessToken"
import { IRequestOtp, IRequestUpdateProfile, IRequestVerifyOtp, IResponseOtp, IResponseVerifyPhoneNumber } from "@type/Auth"
import { Profile } from "@type/Profile"
import { apiCbPayClientWithAuth, apiClient, apiClientWithAuth, apiDotaClient } from "@util/Api/Client"
import { RequestOptions } from "@util/Api/Client/ApiClient"

const getAccessToken = async (params: any, config?: RequestOptions) => {
  try {
    return await apiClient.get<AccessToken>("/access-token", { params, ...config })
  } catch (error) {
    return null
  }
}

const profile = async (config?: RequestOptions) => {
  console.log("config", config)
  try {
    return await apiDotaClient.get<Profile>("/profile", config)
  } catch (error) {
    return null
  }
}

const updateProfile = async (data: IRequestUpdateProfile, config?: RequestOptions) => {
  return await apiClientWithAuth.patch<Profile>("/profile", data, config)
}

const requestOtp = async (data: IRequestOtp) => {
  return apiCbPayClientWithAuth.post<IResponseOtp>("/auth/request-otp", data)
}

const verifyPhoneNumber = async (phoneNumber: string) => {
  return apiClientWithAuth.get<IResponseVerifyPhoneNumber>(`/verify-phone/${phoneNumber}`)
}

const verifyOtp = async (data: IRequestVerifyOtp) => {
  return apiCbPayClientWithAuth.post(`/auth/verify-otp`, data)
}

const changeWalletPassword = (body: { oldPasscode?: string; newPasscode: string; otp?: string }) => {
  return apiCbPayClientWithAuth.put(`/wallet/passcode`, body)
}

const createPaymentPassword = (body: { passcode: string }) => {
  return apiCbPayClientWithAuth.post(`/wallet/passcode`, body)
}

export const AuthApi = {
  createPaymentPassword,
  changeWalletPassword,
  getAccessToken,
  profile,
  requestOtp,
  verifyPhoneNumber,
  verifyOtp,
  updateProfile,
}
