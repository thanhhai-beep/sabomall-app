"use client"

import { saveOtpState } from "../recoil"
import classNames from "classnames"
import React, { useMemo, useState } from "react"
import { useRecoilState } from "recoil"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useQueryClient } from "@tanstack/react-query"
import OTPInput from "@/app/cart-payment/section/OtpCustom"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useChangeWalletPassword, useCreatePaymentPasswordMutation } from "@/hook/useWallet"

type Props = {
  isOpen: boolean
  handleOpenSetupPaymentPwd: () => void
  handleOpenNotification: () => void
  setTypeSetupPwd: (type: string) => void
  typeSetupPwd?: string
}

export const DrawerSetupPaymentPassword: React.FC<Props> = ({ isOpen, handleOpenSetupPaymentPwd, handleOpenNotification, typeSetupPwd, setTypeSetupPwd }) => {
  const [password, setPassword] = useState<string>("")
  const [rePassword, setRePassword] = useState<string>("")
  const [messageErrRePassword, setMessageErrRePassword] = useState<string>("")
  const queryClient = useQueryClient()
  const { setMessage } = useMessageNotification()

  const createPaymentPwdMutation = useCreatePaymentPasswordMutation()
  const changeWalletPasswordMutation = useChangeWalletPassword()

  const [saveOtp, setSaveOtp] = useRecoilState(saveOtpState)

  const isDisable = useMemo(() => {
    return password.trim() === "" || rePassword.trim() === "" || password.length !== 6 || rePassword.length !== 6
  }, [password, rePassword])

  const onSubmit = async () => {
    try {
      if (typeSetupPwd === "CREATE") {
        await createPaymentPwdMutation.mutateAsync(
          {
            passcode: password,
          },
          {
            onSuccess: () => {
              setTypeSetupPwd("FORGOT")
            },
          }
        )
      }

      if (typeSetupPwd === "FORGOT" && saveOtp) {
        changeWalletPasswordMutation.mutateAsync(
          {
            otp: saveOtp,
            newPasscode: password,
          },
          {
            onSuccess: () => {
              setSaveOtp("")
            },
          }
        )
      }
      setMessage("Thiết lập mật khẩu thanh toán thành công")
      queryClient.invalidateQueries({ queryKey: ["getCustomer"] })
      onCloseAndResetState()
    } catch (error: any) {
      const err = error?.response?.data?.error
      if (err === "wallet-003") {
        setMessage("Bạn đã thiết lập mật khẩu thanh toán trước đó")
      } else {
        setMessage("Thiết lập mất khẩu thanh toán thất bại")
      }
    }
  }

  const onCloseAndResetState = () => {
    handleOpenSetupPaymentPwd()
    setPassword("")
    setRePassword("")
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
        handleOpenNotification()
        onCloseAndResetState()
      }}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      key={"bottom"}
    >
      <div>
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">Thiết Lập Mật Khẩu Thanh Toán</div>
          <FontAwesomeIcon
            onClick={() => {
              onCloseAndResetState()
            }}
            className="text-[20px] text-gray_300"
            icon={faXmark}
          />
        </div>
        <div className="mt-4 flex flex-col gap-2 m-4">
          <div className="font-medium text-gray_900 text-start">Nhập mật khẩu thanh toán</div>
          <OTPInput
            value={password}
            onChange={(otp: string) => {
              setPassword(otp)
            }}
            shouldAutoFocus={true}
            containerStyle={"flex items-stretch justify-between "}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_300  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3"></div>

          <div className="font-medium text-gray_900 text-start">Nhập lại mật khẩu thanh toán</div>
          <OTPInput
            value={rePassword}
            onChange={(otp: string) => {
              setRePassword(otp)
              let messageErr = ""
              if (password.length === 6 && otp.length === 6 && password !== otp) {
                messageErr = "Mật khẩu không trùng khớp"
                setMessageErrRePassword(messageErr)
              }

              if (password.length === 6 && otp.length === 6 && password === rePassword) {
                setMessageErrRePassword(messageErr)
              }

              setMessageErrRePassword(messageErr)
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
                  messageErrRePassword && "border-red_900"
                )}
                type="text"
                placeholder="_"
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />
          <div className="h-3">{messageErrRePassword && <div className="text-start text-red_900 text-xs">{messageErrRePassword}</div>}</div>

          <div className="mt-4">
            <Button
              loading={createPaymentPwdMutation.isPending}
              onClick={() => {
                onSubmit()
              }}
              disabled={isDisable || !!messageErrRePassword}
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
