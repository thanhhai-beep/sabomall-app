export interface IRequestOtp {
  method: "SMS"
  phone: string
}

export interface IResponseOtp {
  count: number
  success: boolean
}

export interface IResponseVerifyPhoneNumber {
  verified: boolean
}

export interface IRequestVerifyOtp {
  otp: string
  method: "SMS"
}

export interface IRequestUpdateProfile {
  mobile?: string
}
