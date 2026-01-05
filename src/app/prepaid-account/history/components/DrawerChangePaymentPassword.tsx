"use client"

import classNames from "classnames"
import React, { useMemo, useState } from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import OTPInput from "@/app/cart-payment/section/OtpCustom"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useChangeWalletPassword } from "@/hook/useWallet"

type Props = {
  isOpen: boolean
  handleIsOpenChangePaymentPwd: () => void
  handleIsOpenPaymentPwd: () => void
}

export const DrawerChangePaymentPassword: React.FC<Props> = ({ isOpen, handleIsOpenChangePaymentPwd }) => {
  const [password, setPassword] = useState<string>("")
  const [newPassword, setNewPassword] = useState<string>("")
  const [reNewPassword, setNewRePassword] = useState<string>("")
  const [messageErrNewRePassword, setMessageErrNewRePassword] = useState<string>("")
  const [messageErrNewPassword, setMessageErrNewPassword] = useState<string>("")
  const [messageErrOldPassword, setMessageErrOldPassword] = useState<string>("")

  const { setMessage } = useMessageNotification()

  const changeWalletPasswordMutation = useChangeWalletPassword()

  const isDisable = useMemo(() => {
    return password.trim() === "" || newPassword.trim() === "" || reNewPassword.trim() === "" || password.length !== 6 || newPassword.length !== 6 || reNewPassword.length !== 6
  }, [password, newPassword, reNewPassword])

  const onSubmit = async () => {
    try {
      await changeWalletPasswordMutation.mutateAsync({
        oldPasscode: password,
        newPasscode: newPassword,
      })
      setMessage("Đổi mật khẩu thanh toán thành công")
      onCloseAndResetState()
    } catch (error: any) {
      const err = error?.response?.data?.error
      if (err !== "wallet-002") {
        setMessageErrNewPassword("Mật khẩu mới không được trùng với mật khẩu cũ")
      } else {
        setMessageErrOldPassword("Mật khẩu cũ không đúng")
      }
    }
  }

  const onCloseAndResetState = () => {
    handleIsOpenChangePaymentPwd()
    setPassword("")
    setNewPassword("")
    setNewRePassword("")
    setMessageErrNewRePassword("")
    setMessageErrNewRePassword("")
    setMessageErrOldPassword("")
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
        onCloseAndResetState()
      }}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div>
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Đổi mật khẩu thanh toán</div>
          <FontAwesomeIcon
            onClick={() => {
              onCloseAndResetState()
            }}
            className="text-[20px] text-gray_300"
            icon={faXmark}
          />
        </div>
        <div className="mt-4 flex flex-col gap-2 m-4">
          <div className="font-medium text-gray_900 text-start">Mật khẩu hiện tại</div>
          <OTPInput
            value={password}
            onChange={(otp: string) => {
              setPassword(otp)
            }}
            containerStyle={"flex items-stretch justify-between "}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_300  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]",
                  messageErrOldPassword && "border-red_900"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3">{messageErrOldPassword && <div className="text-start text-red_900 text-xs">{messageErrOldPassword}</div>}</div>

          <div className="font-medium text-gray_900 text-start">Mật khẩu thanh toán mới</div>
          <OTPInput
            value={newPassword}
            onChange={(otp: string) => {
              setNewPassword(otp)
            }}
            containerStyle={"flex items-stretch justify-between "}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_300  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]",
                  messageErrNewPassword && "border-red_900"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3">{messageErrNewPassword && <div className="text-start text-red_900 text-xs">{messageErrNewPassword}</div>}</div>

          <div className="font-medium text-gray_900 text-start">Xác nhận mật khẩu thanh toán mới</div>
          <OTPInput
            value={reNewPassword}
            onChange={(otp: string) => {
              setNewRePassword(otp)
              let messageErr = ""
              if (newPassword.length === 6 && otp.length === 6 && newPassword !== otp) {
                messageErr = "Mật khẩu xác nhận không giống với mật khẩu mới"
                setMessageErrNewRePassword(messageErr)
              }

              if (newPassword.length === 6 && otp.length === 6 && newPassword === reNewPassword) {
                setMessageErrNewRePassword(messageErr)
              }

              setMessageErrNewRePassword(messageErr)
            }}
            containerStyle={"flex items-stretch justify-between "}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_300  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]",
                  messageErrNewRePassword && "border-red_900"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3">{messageErrNewRePassword && <div className="text-start text-red_900 text-xs">{messageErrNewRePassword}</div>}</div>

          <div className="mt-4">
            <Button
              loading={changeWalletPasswordMutation.isPending}
              onClick={() => {
                onSubmit()
              }}
              disabled={isDisable || !!messageErrNewRePassword}
              className={`h-10 text-base leading-5 font-normal !shadow-none`}
              block
              type="primary"
              size="large"
              title="Xác nhận"
            />
          </div>
        </div>
      </div>
    </Drawer>
  )
}
