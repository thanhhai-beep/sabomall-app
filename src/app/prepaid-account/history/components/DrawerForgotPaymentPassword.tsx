"use client"

import { saveOtpState } from "../recoil"
import classNames from "classnames"
import React, { useEffect, useMemo, useState } from "react"
import { useSetRecoilState } from "recoil"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import OTPInput from "@/app/cart-payment/section/OtpCustom"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useRequestOtp, useUpdateProfile, useVerifyOtp } from "@/hook/useAuth"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { localStore } from "@/util/LocalStore"

type Props = {
  isOpen: boolean
  handleOpenForgotPaymentPwd: () => void
  handleIsOpenPaymentPwd: () => void
  handleOpenSetupPaymentPwd: () => void
}

export const DrawerForgotPaymentPassword: React.FC<Props> = ({ isOpen, handleOpenForgotPaymentPwd, handleIsOpenPaymentPwd, handleOpenSetupPaymentPwd }) => {
  const [password, setPassword] = useState<string>("")
  const [errMessage, setErrMessage] = useState<string>("")
  const [countDown, setCountDown] = useState<number>(60)
  const setSaveOtp = useSetRecoilState(saveOtpState)

  const profile = useMemo(() => localStore.getJson("loggedUser"), [])

  const { setMessage } = useMessageNotification()

  useEffect(() => {
    const interval = setInterval(() => {
      setCountDown((prev) => prev - 1)
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [countDown])

  useEffect(() => {
    if (isOpen) {
      setCountDown(60)
    }
  }, [isOpen])

  const requestOtpMutation = useRequestOtp()

  const verifyOtpMutation = useVerifyOtp()
  const updateProfileMutation = useUpdateProfile()

  const requestOTP = async () => {
    try {
      const body: any = {
        phone: profile?.mobile,
        method: "SMS",
      }
      await requestOtpMutation.mutateAsync(body)
      setMessage("Đã gửi yêu cầu OTP")
    } catch (error: any) {
      let message = "Gửi yêu cầu OTP thất bại"
      const err = error?.response?.data?.error
      if (err !== "auth-004") {
        message = "Bạn vừa yêu cầu gửi otp. Vui lòng đợi"
      }
      setMessage(message)
    } finally {
      setCountDown(60)
    }
  }

  const verifyOtp = async () => {
    try {
      const body: any = {
        otp: password,
        method: "SMS",
      }
      await verifyOtpMutation.mutateAsync(body)
      updateProfileMutation.mutate({ mobile: profile?.mobile })
      setSaveOtp(password)
      handleOpenSetupPaymentPwd()
      onClose()
    } catch (error: any) {
      let message = ""
      const err = error?.response?.data?.error
      if (err && err == "auth-002") {
        message = "Mã OTP không chính xác"
      } else if (err && err == "auth-003") {
        message = "Mã OPT hết hạn"
      } else {
        message = "Xác nhận OTP thất bại do đã có lỗi xảy ra"
      }
      setErrMessage(message)
    }
  }

  const isDisable = useMemo(() => {
    return password?.length < 6 || password === ""
  }, [password])

  const onClose = () => {
    handleOpenForgotPaymentPwd()
    setPassword("")
    setErrMessage("")
  }

  return (
    <Drawer
      open={isOpen}
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      onClose={() => {
        onClose()
        handleIsOpenPaymentPwd()
      }}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div>
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Quên mật khẩu thanh toán</div>
          <FontAwesomeIcon onClick={onClose} className="  text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className="text-xs text-gray_700">Mã xác minh (OTP) đã được gửi tới số điện thoại</div>
        <div className="text-primary text-base font-medium mt-1">{profile?.mobile}</div>
        <div className="mt-4 flex flex-col gap-2 m-4">
          <div className="flex justify-between items-center">
            <div className="font-medium text-gray_900 ">Nhập mã xác minh</div>
            {isOpen && countDown > 0 ? (
              <div className="text-xs text-gray_300">
                Gửi lại mã <span className="text-gray_900">({countDown}s)</span>
              </div>
            ) : (
              <div className="text-purple_100 text-xs" onClick={requestOTP}>
                Gửi lại mã
              </div>
            )}
          </div>
          <OTPInput
            value={password}
            onChange={(otp: string) => {
              setPassword(otp)
            }}
            shouldAutoFocus={true}
            containerStyle={"flex !justify-between"}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_300  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]",
                  errMessage && "border-red_900"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3">{errMessage && <div className="text-start text-red_900 text-xs">{errMessage}</div>}</div>

          <div className="text-gray_700 text-xs my-4 text-start">Chỉ được nhận OTP 5 lần/ngày, mỗi lần nhận OTP cách nhau 1 phút</div>
          <Button
            loading={verifyOtpMutation.isPending}
            onClick={verifyOtp}
            disabled={isDisable}
            className={`h-10 text-base leading-5 font-normal !shadow-none`}
            block
            type="primary"
            size="large"
            title="Xác nhận"
          />
        </div>
      </div>
    </Drawer>
  )
}
