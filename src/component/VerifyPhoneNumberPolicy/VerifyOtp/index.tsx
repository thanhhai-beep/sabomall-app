import { Drawer } from "antd"
import { get } from "lodash"
import { useEffect, useState } from "react"
import { Button, InputText } from "@component/DesignSystem/Basic"
import { drawerStyle } from "@component/VerifyPhoneNumberPolicy/VerifyOtp/style"
import { faChevronLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useRequestOtp, useVerifyOtp } from "@hook/useAuth"

interface Props {
  phoneNumber: string
  onClose?: () => void
  onVerifySuccess?: () => void
}

export const VerifyOtp = (props: Props) => {
  const [otp, setOtp] = useState<string | undefined>(undefined)
  const [error, setError] = useState<string | undefined>(undefined)
  const [countRetryOtp, setCountRetryOtp] = useState(0)
  const [countDownOtp, setCountDownOtp] = useState(60)
  const [isResendOtp, setIsResendOtp] = useState(false)
  const requestOtp = useRequestOtp()
  const verifyOtp = useVerifyOtp()
  const [showCountRetryOtp, setShowCountRetryOtp] = useState(true)

  useEffect(() => {
    handleRequestOtp()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleRequestOtp = () => {
    requestOtp
      .mutateAsync({
        method: "SMS",
        phone: props.phoneNumber,
      })
      .then((response) => {
        setCountRetryOtp(response?.data?.count)
        setShowCountRetryOtp(true)
      })
      .catch((error) => {
        if (get(error, "response.data.error") === "auth-004") {
          setError("Nếu bạn đổi số điện thoại xác minh. Vui lòng thử lại sau 1 phút")
          setShowCountRetryOtp(false)
        } else if (get(error, "response.data.error") === "auth-005") {
          setCountRetryOtp(5)
          setShowCountRetryOtp(true)
        } else if (get(error, "response.data.error") == "auth-007") {
          setError("Số điện thoại đã được xác thực trước đó")
          setShowCountRetryOtp(false)
        } else {
          setError("Có lỗi xảy ra. Vui lòng thử lại")
          setShowCountRetryOtp(false)
        }
      })
  }

  const handleVerifyOtp = () => {
    verifyOtp
      .mutateAsync({
        method: "SMS",
        otp: otp as string,
      })
      .then(() => {
        props?.onVerifySuccess?.()
      })
      .catch((error) => {
        if (error?.response?.data.error && error?.response?.data.error == "auth-002") {
          setError("Mã OTP không chính xác")
        } else if (error?.response?.data.error && error?.response?.data.error == "auth-003") {
          setError("Mã OPT hết hạn")
        } else {
          setError("Xác nhận OTP thất bại do đã có lỗi xảy ra")
        }
      })
  }

  const handleChangePhoneNumber = () => {
    props?.onClose?.()
  }

  const handleResendOtp = () => {
    setIsResendOtp(true)
    const itv = setInterval(() => {
      setCountDownOtp((countDown) => {
        countDown--
        if (countDown === 0) {
          setIsResendOtp(false)
          handleRequestOtp()
          setError(undefined)
          setCountDownOtp(60)
          clearInterval(itv)
        }
        return countDown
      })
    }, 1000)
  }

  return (
    <Drawer rootClassName={drawerStyle} placement={"bottom"} closeIcon={false} title={null} open={true} height={"auto"} destroyOnClose={true}>
      <div className={"flex flex-col gap-[16px]"}>
        <div className={"text-[16px] text-gray_900 flex items-center gap-[8px] mb-[16px]"}>
          <FontAwesomeIcon onClick={props.onClose} icon={faChevronLeft} />
          <span className={"font-semibold"}>Xác minh số điện thoại</span>
        </div>
        <div className={"text-center"}>
          <div className={"text-[12px] text-gray_900 text-center mb-[8px]"}>Mã xác thực (OTP) đã được gửi tới số điện thoại</div>
          <div className={"text-[16px] text-gray_900 text-center font-semibold"}>{props.phoneNumber}</div>
        </div>

        <div className={"input-otp mb-[32px] h-[57px]"}>
          <InputText value={otp} placeholder={"Nhập mã xác thực"} onChange={(e) => setOtp(e.target.value)} />
          <div className={"mt-[8px] text-[12px] text-red_800"}>{error}</div>
        </div>

        <div onClick={() => handleResendOtp()} className={"text-[12px] text-center"}>
          {!isResendOtp ? (
            <>
              <span className={"text-blue_700"}>Gửi lại mã xác thực&nbsp;</span>

              {showCountRetryOtp ? (
                <span className="mt-2 text-gray_900 text-left not-italic font-normal leading-normal cursor-pointer">(Còn {5 - countRetryOtp}/5 lần gửi lại mã ngày hôm nay)</span>
              ) : (
                ""
              )}
            </>
          ) : (
            <span className={"text-blue_700"}>{countDownOtp}s</span>
          )}
        </div>

        <Button loading={verifyOtp.isPending} disabled={!otp} onClick={handleVerifyOtp} className={"text-[16px] w-full h-[40px]"} title={"Xác nhận"} />

        <div className={"text-[12px] text-primary text-center"} onClick={() => handleChangePhoneNumber()}>
          Chọn số điện khác
        </div>
      </div>
    </Drawer>
  )
}
