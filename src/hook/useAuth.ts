import { AuthApi } from "@api/Client/AuthApi"
import { useMutation } from "@tanstack/react-query"
import { IRequestOtp, IRequestUpdateProfile, IRequestVerifyOtp } from "@type/Auth"

export const useRequestOtp = () => {
  return useMutation({
    mutationKey: ["request-otp"],
    mutationFn: (data: IRequestOtp) => AuthApi.requestOtp(data),
    retry: false,
  })
}

export const useVerifyPhoneNumber = () => {
  return useMutation({
    mutationKey: ["verify-phone-number"],
    mutationFn: (phoneNumber: string) => AuthApi.verifyPhoneNumber(phoneNumber),
  })
}

export const useVerifyOtp = () => {
  return useMutation({
    mutationKey: ["verify-otp"],
    mutationFn: (data: IRequestVerifyOtp) => AuthApi.verifyOtp(data),
  })
}

export const useUpdateProfile = () => {
  return useMutation({
    mutationKey: ["update-profile"],
    mutationFn: (data: IRequestUpdateProfile) => AuthApi.updateProfile(data),
  })
}
