"use client"

import { useState } from "react"
import { VerifyOtp } from "@component/VerifyPhoneNumberPolicy/VerifyOtp"
import { VerifyPhoneNumber } from "@component/VerifyPhoneNumberPolicy/VerifyPhoneNumber"
import { useUpdateProfile } from "@hook/useAuth"
import { useMessageNotification } from "@hook/useMessageNotification"
import { usePathname } from "next/navigation"

interface Props {
  phoneNumber?: string
  agreePolicy: boolean
}

export const VerifyPhoneNumberPolicy = (props: Props) => {
  const { agreePolicy } = props
  const [isShowVerifyPhoneNumber, setIsShowVerifyPhoneNumber] = useState(true)
  const [isShowVerifyOtp, setIsShowVerifyOtp] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>(props.phoneNumber)
  const updateProfile = useUpdateProfile()
  const { setMessage } = useMessageNotification()
  const path = usePathname();
  const pathnameNotShow = ["/authentication", "/sapo"]

  // useEffect(() => {
  //   setIsShowVerifyOtp(true)
  //   setIsShowVerifyPhoneNumber(false)
  // }, [])

  const handleVerify = (verified: boolean) => {
    if (verified) {
      //setIsShowVerifyPhoneNumber(false)
      //setIsShowVerifyOtp(true)
      handleUpdateProfile()
    }
  }

  const handleCloseOtp = () => {
    setIsShowVerifyOtp(false)
    setIsShowVerifyPhoneNumber(true)
  }

  const handleUpdateProfile = () => {
    updateProfile.mutateAsync({ mobile: phoneNumber }).then(() => {
      setMessage("Cập nhật thành công")
      setIsShowVerifyOtp(false)
      setIsShowVerifyPhoneNumber(false)
    })
  }

  return (
    <>
      <VerifyPhoneNumber open={isShowVerifyPhoneNumber && !pathnameNotShow.includes(path)} agreePolicy={agreePolicy} phoneNumber={phoneNumber} onVerify={handleVerify} onChange={(phoneNumber) => setPhoneNumber(phoneNumber)} />
      {isShowVerifyOtp && <VerifyOtp phoneNumber={phoneNumber as string} onVerifySuccess={handleUpdateProfile} onClose={handleCloseOtp} />}
    </>
  )
}
