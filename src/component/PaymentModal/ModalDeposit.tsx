import { InputMoneyAmout } from "./InputMoneyAmout"
import { Drawer, Spin } from "antd"
import { useEffect, useMemo, useState } from "react"
import { useRecoilState } from "recoil"
import { useCopyToClipboard, useDebounceValue } from "usehooks-ts"
import { ToastSuccess } from "@component/DesignSystem/Basic/Toast"
import { drawerStyle } from "@component/Services/style"
import { faClose, faCopy } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useDeposit } from "@hook/draft-order/useDeposit"
import { Profile } from "@type/Profile"
import { currencyCartConfirm as currencyRecoil } from "@/recoil"

const MIN_AMOUNT_VND = 100000

export const ModalDeposit = ({ onClose, totalAmount, refetch, userLogged }: { userLogged: Profile | null; onClose: () => void; totalAmount: number; refetch: () => void }) => {
  const [currency] = useRecoilState(currencyRecoil)
  const qrType = useMemo(() => (currency === "VND" ? "CBPAY" : "ALIPAY"), [currency])
  const [amount, setAmount] = useState<string>(Math.max(totalAmount + 1, MIN_AMOUNT_VND).toString())
  const [amountDebounce] = useDebounceValue<string>(amount, 1000)
  const { qrCodeInfo, loading, paymentData } = useDeposit(
    {
      paymentMethod: "ck",
      orderCodes: "[]",
      amount: amountDebounce,
      type: "WALLET_DEPOSIT",
      currency: currency,
      isNewPayment: true,
    },
    !!qrType,
    qrType
  )

  const [, onCopyToClipboard] = useCopyToClipboard()
  const [isLoadingQR, setIsQRLoading] = useState(true)
  useEffect(() => {
    setIsQRLoading(true)
    const interval = setTimeout(() => {
      setIsQRLoading(false)
    }, 500)

    return () => clearTimeout(interval)
  }, [amountDebounce])

  return (
    <Drawer rootClassName={drawerStyle} closeIcon={null} open={true} placement={"bottom"} height={260}>
      <Spin spinning={loading}>
        <div className={"text-center relative mb-4"}>
          <div className={"text-[16px] font-semibold text-gray_900 mt-1"}>Quét mã QR để chuyển thêm</div>
          <FontAwesomeIcon onClick={() => onClose()} className={"absolute top-[-0px] right-[-5px] text-base text-gray_600"} icon={faClose} />
        </div>
        <div className=" flex flex-col gap-4  items-center">
          <Spin spinning={isLoadingQR || loading}>
            <img
              alt=""
              className=" w-[240px] h-[200px] object-contain"
              src={
                qrType !== "CBPAY" || paymentData?.paymentMethod === "ck"
                  ? qrCodeInfo?.image
                      ?.replace?.("{totalAmount}", Math.max(totalAmount, Number(amount)).toString())
                      ?.replace?.("{username}", currency === "VND" ? (userLogged ? userLogged.username : "") : qrCodeInfo?.accountName)
                  : `data:image/gif;base64, ${qrCodeInfo?.image}`
              }
            />
          </Spin>

          {currency === "VND" && (
            <>
              <InputMoneyAmout amount={amount} setAmount={setAmount} totalAmount={totalAmount} />

              <div className="flex flex-row justify-between gap-8 w-full">
                <div className=" w-1/3 truncate  text-xs text-gray_600 ">Ngân hàng:</div>
                <div className="text-xs text-gray_900 font-medium text-right">{qrCodeInfo?.bankName}</div>
              </div>
              <div className="flex flex-row justify-between gap-8 w-full">
                <div className=" w-1/3 truncate  text-xs text-gray_600 ">Số tài khoản:</div>
                <div className="text-xs text-gray_900 font-medium text-right">
                  {qrCodeInfo?.accountNumber}
                  <FontAwesomeIcon
                    onClick={() => {
                      onCopyToClipboard(qrCodeInfo?.accountNumber ?? "")
                      ToastSuccess({
                        title: "Thông Báo",
                        message: "Sao chép thành công",
                        key: "save",
                      })
                    }}
                    className="text-sm text-gray_300 ml-1"
                    icon={faCopy}
                  />
                </div>
              </div>
            </>
          )}

          {currency === "CNH" && (
            <div className="flex flex-row justify-between gap-8 w-full">
              <div className=" w-1/3 truncate  text-xs text-gray_600 ">Tên chủ tài khoản:</div>
              <div className="text-xs text-gray_900 font-medium text-right">义乌市焉羽电子商务有限公司</div>
            </div>
          )}

          {currency !== "VND" && (
            <div className="flex flex-row justify-between gap-8 w-full">
              <div className=" w-1/3 truncate  text-xs text-gray_600 ">Tên tài khoản:</div>
              <div className="text-xs text-gray_900 font-medium text-right">{"ruanshibi513@gmail.com"}</div>
            </div>
          )}
          <div className="flex flex-row justify-between gap-8 w-full">
            <div className=" w-1/3 truncate  text-xs text-gray_600 ">Nội dung:</div>
            <div className="text-xs text-gray_900 font-medium text-right">
              {currency === "VND" ? qrCodeInfo?.note?.replace("{username}", userLogged ? userLogged.username : "") : qrCodeInfo?.accountName}
              <FontAwesomeIcon
                onClick={() => {
                  onCopyToClipboard(currency === "VND" ? qrCodeInfo?.note?.replace("{username}", userLogged ? userLogged.username : "") ?? "" : qrCodeInfo?.accountName ?? "")
                  ToastSuccess({
                    title: "Thông Báo",
                    message: "Sao chép thành công",
                    key: "save",
                  })
                }}
                className="text-sm text-gray_300 ml-1"
                icon={faCopy}
              />
            </div>
          </div>
        </div>
        <div className=" flex flex-row gap-2">
          <a
            // href={`${qrCodeInfo?.image?.replace?.("{totalAmount}", amount.replace(/\D/g, ""))?.replace?.("{user}", qrCodeInfo?.accountName)}`}
            href={
              qrType !== "CBPAY" || paymentData?.paymentMethod === "ck"
                ? qrCodeInfo?.image
                    ?.replace?.("{totalAmount}", Math.max(totalAmount, Number(amount)).toString())
                    ?.replace?.("{username}", currency === "VND" ? (userLogged ? userLogged.username : "") : qrCodeInfo?.accountName)
                : `data:image/gif;base64, ${qrCodeInfo?.image}`
            }
            download
            rel="noopener noreferrer"
            target="_blank"
            className={"mt-[48px] w-full bg-orange_300 text-sm text-primary text-center h-[40px] leading-[40px] rounded-[8px]"}
          >
            Tải mã QR
          </a>
          <div
            onClick={() => {
              onClose()
              refetch()
            }}
            className={"mt-[48px] w-full bg-primary text-sm text-white text-center h-[40px] leading-[40px] rounded-[8px]"}
          >
            Tôi đã chuyển khoản
          </div>
        </div>
      </Spin>
    </Drawer>
  )
}
