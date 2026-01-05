import { Form } from "antd"
import classNames from "classnames"
import React, { useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { Drawer } from "@component/DesignSystem/Basic/Drawer"
import OTPInput from "@component/PaymentModal/OtpCustom"
import { css } from "@emotion/css"
import { useMessageNotification } from "@hook/useMessageNotification"
import { useCreateWalletPasscode } from "@hook/useWallet"

type Props = {
  onClose: () => void
}

export const ModalCreatePassCode = ({ onClose }: Props) => {
  const [password, setPassword] = useState("")
  const [repassword, setRepassword] = useState("")
  const [validateRetype, setValidateRetype] = useState("")
  const [formRef] = Form.useForm()
  const { setMessage } = useMessageNotification()

  const callCreateWalletPasscode = useCreateWalletPasscode({
    onSuccess: () => {
      setMessage("Thiết lập mật khẩu thanh toán thành công")

      setTimeout(() => {
        cancelPopup()
        window.location.reload()
      }, 1500)
    },
    onError: (err: any) => {
      setMessage(`${err?.response?.data?.error == "wallet-003" ? "Bạn đã thiết lập mật khẩu thanh toán trước đó" : "Gặp lỗi khi Thiết lập mật khẩu thanh toán"}`)
      cancelPopup()
    },
  })

  const cancelPopup = () => {
    formRef.resetFields()
    onClose()
  }

  const validateMessages = {
    required: "Cần nhập ${label}!",
    types: {
      email: "${label} is not a valid email!",
      string: "${label} không hợp lệ!",
    },
  }
  const handleChange = (password: string) => {
    setPassword(password)
  }

  const handleChangTypeRepassword = (repassword: string) => {
    setRepassword(repassword)
    if (repassword != password) {
      setValidateRetype("Mật khẩu chưa trùng nhau, vui lòng thử lại!")
    } else {
      setValidateRetype("")
    }
  }

  const onFinish = () => {
    if (password.length < 6 || repassword.length < 6) {
      setValidateRetype("Vui lòng thiết lập mật khẩu thanh toán để tiếp tục!")
    }

    if (
      password &&
      repassword &&
      password == repassword &&
      password.length == 6
      // && saveOtp
    ) {
      callCreateWalletPasscode.mutate(password)
    }
  }

  return (
    <Drawer
      rootClassName={css`
        .ant-drawer-content-wrapper,
        .ant-drawer-content {
          border-radius: 12px 12px 0 0;
        }
        .ant-drawer-body {
          padding: 8px 0 0 0;
        }
      `}
      title={<div className={"text-[16px] text-[#1A1A1A] font-[590] mb-[16px]"}>Mật khẩu thanh toán</div>}
      placement={"bottom"}
      showCloseIcon={true}
      closeIconClassName={"text-gray_600"}
      height={"auto"}
      onClose={() => onClose()}
    >
      <Form form={formRef} name="basic" onFinish={onFinish} validateMessages={validateMessages} className={"p-4 pt-0"}>
        <div className="text-[#1A1A1A] text-[14px] text-start leading-[22px] font-[510]">Mật khẩu thanh toán </div>
        <div className="mt-2">
          <Form.Item name="password">
            <OTPInput
              value={password}
              shouldAutoFocus={true}
              renderSeparator={<span className="w-[12px]" />}
              renderInput={(ps) => (
                <input
                  {...ps}
                  value={ps.value ? "•" : ""}
                  maxLength={1}
                  className={classNames(
                    "placeholder:text-[#EBEBEB]  font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_200  focus:!border-primary text-center",
                    !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]"
                  )}
                  type="text"
                  placeholder="_"
                  disabled={callCreateWalletPasscode.isPending}
                />
              )}
              onChange={handleChange}
              numInputs={6}
              skipDefaultStyles={true}
              inputType={"number"}
              inputStyle={"focus:border-primary2 w-[40px] text-center"}
            />
          </Form.Item>
        </div>

        <div className="-mt-2 text-[#1A1A1A] text-[14px] text-start leading-[22px] font-[510]">Xác nhận mật khẩu thanh toán </div>
        <div className="mt-2 mb-4">
          <Form.Item name="rePassword">
            <OTPInput
              value={repassword}
              renderSeparator={<span className="w-[12px]" />}
              renderInput={(ps) => (
                <input
                  {...ps}
                  value={ps.value ? "•" : ""}
                  maxLength={1}
                  className={classNames(
                    "placeholder:text-[#EBEBEB]  font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_200  focus:!border-primary text-center",
                    !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]"
                  )}
                  type="text"
                  placeholder="_"
                  disabled={callCreateWalletPasscode.isPending}
                />
              )}
              onChange={handleChangTypeRepassword}
              numInputs={6}
              skipDefaultStyles={true}
              inputType={"number"}
              inputStyle={"focus:border-primary2 w-[40px] text-center"}
            />
          </Form.Item>
        </div>

        <div className="h-[18px] text-center -mt-2 text-primary text-sm not-italic font-normal leading-[18px]">{validateRetype && validateRetype}</div>

        <div className="mt-4 flex justify-center w-[calc(100vw_-_32px)] ">
          <Button type="primary" loading={callCreateWalletPasscode.isPending} htmlType="submit" title={"Thiết lập"} className={"h-[38px] w-full"}></Button>
        </div>
      </Form>
    </Drawer>
  )
}
