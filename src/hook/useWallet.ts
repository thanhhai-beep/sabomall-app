import { WalletApi } from "@api/Client/WalletApi"
import { useMutation } from "@tanstack/react-query"
import { AuthApi } from "@/api/Client/AuthApi"
import { CustomerApi } from "@/api/Client/CustomerApi"

interface ICallback {
  onSuccess: () => void
  onError: (err: any) => void
}

export const useCreateWalletPasscode = ({ onSuccess, onError }: ICallback) => {
  return useMutation({
    mutationKey: ["wallet.create_passcode"],
    mutationFn: (code: string) => WalletApi.createWalletPasscode(code),
    onSuccess: () => {
      onSuccess()
    },
    onError: (errors: any) => {
      onError(errors)
    },
  })
}
export const useChangeWalletPassword = () =>
  useMutation({
    mutationKey: ["useChangeWalletPassword"],
    mutationFn: (body: { oldPasscode?: string; newPasscode: string; otp?: string }) => AuthApi.changeWalletPassword(body),
  })

export const useRequestOTPMutation = () =>
  useMutation({
    mutationKey: ["useRequestOTPMutation"],
    mutationFn: (body: { method: string; phone: string }) => CustomerApi.requestOTP(body),
  })

export const useVedifyOTPMutation = () =>
  useMutation({
    mutationKey: ["useVedifyOTPMutation"],
    mutationFn: (body: { method: string; otp: string }) => CustomerApi.verifyOTP(body),
  })

export const useCreatePaymentPasswordMutation = () =>
  useMutation({
    mutationKey: ["useCreatePaymentPassword"],
    mutationFn: (body: { passcode: string }) => AuthApi.createPaymentPassword(body),
  })
