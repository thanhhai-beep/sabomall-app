import { Currency } from "@/recoil"

export interface ICustomer {
  tenant: string
  code: string
  name: string
  owner: string
  email: string
  ledge: string
  balance: number
  status: string
  currency: string
  lastTransaction: string
  walletPasscodeStatus: string
}

export interface ResponseDataApiCbPay {
  tenant: string
  code: Currency
  name: string
  owner: string
  ledge: string
  balance: number
  status: string
  currency: Currency
  lastTransaction: string
  walletPasscodeStatus: WalletPasscodeStatusType
  email: string
}
export type WalletPasscodeStatusType = "UNINITIALIZED" | "INITIALIZED"

export interface IWalletStack extends ResponseDataApiCbPay {}
