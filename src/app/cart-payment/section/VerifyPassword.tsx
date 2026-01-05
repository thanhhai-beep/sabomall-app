import OTPInput from "./OtpCustom"
import { Drawer, type InputRef } from "antd"
import classNames from "classnames"
import Link from "next/link"
import { RefObject, useEffect, useRef, useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { faClose } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { drawerStyle } from "@/component/Services/style"

interface Props {
  onClose?: () => void
  clearMessage?: () => void
  verifyPassword?: (password: string) => void
  onVerifySuccess?: () => void
  messageError?: string
  isLoading?: boolean
}

export const VerifyPassword = (props: Props) => {
  const [password, setPassword] = useState<string | undefined>(undefined)
  const inputRef: RefObject<InputRef> | undefined = useRef() as RefObject<InputRef>
  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus()
    }, 500)
  }, [inputRef])

  return (
    <Drawer rootClassName={drawerStyle} placement={"bottom"} closeIcon={false} title={null} open={true} height={"auto"} destroyOnClose={true}>
      <div className={"flex flex-col gap-[16px]"}>
        <div className={"text-center relative "}>
          <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Nhập mật khẩu thanh toán</div>
          <FontAwesomeIcon onClick={() => props?.onClose?.()} className={"absolute top-[4px] right-[-5px] text-base text-gray_600"} icon={faClose} />
        </div>
        <div className={"input-password mb-[32px] h-[57px]"}>
          <OTPInput
            value={password}
            onChange={(otp: string) => {
              setPassword(otp)
            }}
            shouldAutoFocus={true}
            containerStyle={"flex flex-row justify-between"}
            renderInput={(ps) => (
              <input
                {...ps}
                value={ps.value ? "•" : ""}
                maxLength={1}
                className={classNames(
                  "placeholder:text-gray_300   font-black  focus:placeholder:text-white w-[40px] h-[40px] rounded outline-none border border-neutral_200  focus:!border-primary text-center",
                  !ps.value ? "text-neutral_300 text-[12px]" : "text-gray_900 text-[24px]"
                )}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    props.verifyPassword?.(password!)
                  }
                }}
                type="text"
                placeholder="_"
                disabled={props.isLoading === true}
              />
            )}
            numInputs={6}
            skipDefaultStyles={true}
            inputType={"number"}
          />

          {props.messageError && <div className={"mt-[8px] text-[12px] text-red_800"}>{props.messageError}</div>}
        </div>

        <Link href={`/prepaid-account/history?status=forgot-password`} rel="noopener noreferrer" target="_blank" className={"text-[12px] text-center text-blue_700"}>
          Quên mật khẩu thanh toán?
        </Link>

        <Button
          loading={props.isLoading}
          disabled={!password || password?.length !== 6}
          onClick={() => props.verifyPassword?.(password!)}
          className={"text-[16px] w-full h-[40px]"}
          title={"Xác nhận"}
        />
      </div>
    </Drawer>
  )
}
