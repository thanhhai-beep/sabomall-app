import { ModalBack } from "../section/ModalBack"
import { Spin } from "antd"
import { useRouter } from "next/navigation"
import { FC, useEffect, useState } from "react"
import { useCopyToClipboard } from "usehooks-ts"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { BankInfo, IPaymentResult } from "@type/Payment"
import { ToastSuccess } from "@/component/DesignSystem/Basic/Toast"
import { Header } from "@/component/Header"
import { InputMoneyAmout, MIN_AMOUNT_VND } from "@/component/PaymentModal/InputMoneyAmout"
import { vnFormatter } from "@/util/Currency"

type Props = {
  payment?: IPaymentResult
  loading: boolean
  qrCodeInfo?: BankInfo
  onCheckPayment: (isCheckPayment: boolean) => void
}

export const PaymentQRCode: FC<Props> = ({ payment, loading, qrCodeInfo, onCheckPayment }) => {
  const router = useRouter()
  const { rateValue } = useCurrency()
  const totalPayment = Math.ceil((payment?.totalPayment ?? 0) * rateValue)
  const [amount, setAmount] = useState<string>("")
  const [showBackModal, setShowBackModal] = useState(false)
  const [, onCopyToClipboard] = useCopyToClipboard()

  useEffect(() => {
    setAmount(Math.max(totalPayment + 1, MIN_AMOUNT_VND).toString())
  }, [totalPayment])
  return (
    <div className="bg-gray_50 h-screen ">
      <Header onBack={() => setShowBackModal(true)} title="Quét mã QR để thanh toán" className="bg-white" />

      <Spin wrapperClassName={loading ? "overflow-hidden" : ""} spinning={loading}>
        <div className="flex flex-col gap-4 pb-3 bg-white mt-[57px] ">
          <img
            className=" w-[240px] h-[200px] object-contain mx-auto"
            src={qrCodeInfo?.image?.replace?.("{totalAmount}", Math.max(totalPayment, Number(amount)).toString())?.replace?.("{orderCode}", payment?.orderCode ?? "")}
          />

          <div className="text-center font-medium bg-gray_50 h-[62px] w-full flex flex-col justify-center items-center gap-2">
            <span className="">Cần thanh toán</span>
            <span className="text-primary">
              {vnFormatter(totalPayment)}
              <FontAwesomeIcon
                onClick={() => {
                  onCopyToClipboard(`${totalPayment}`)
                  ToastSuccess({
                    title: "Thông Báo",
                    message: "Sao chép thành công",
                    key: "save",
                  })
                }}
                className="text-sm text-gray_300 ml-1"
                icon={faCopy}
              />
            </span>
          </div>

          <div className="flex flex-col gap-4 px-2">
            {payment && totalPayment < MIN_AMOUNT_VND ? <InputMoneyAmout label="Số tiền thanh toán" amount={amount} setAmount={setAmount} totalAmount={totalPayment} /> : null}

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
            <div className="flex flex-row justify-between gap-8 w-full">
              <div className=" w-1/3 truncate  text-xs text-gray_600 ">Tên tài khoản:</div>
              <div className="text-xs text-gray_900 font-medium text-right">{qrCodeInfo?.accountName}</div>
            </div>
            {/*{(remainAmount ?? 0) > 0 ? (*/}
            {/*  <div className="flex flex-row justify-between gap-8 w-full">*/}
            {/*    <div className="truncate  w-full text-xs text-gray_600 ">*/}
            {/*      Còn lại: <br /> <span className="text-[10px]"> (Thanh toán nốt khi nhận hàng)</span>{" "}*/}
            {/*    </div>{" "}*/}
            {/*    <div className="text-xs text-blue_700 font-medium text-right">{vnFormatter(remainAmount)}</div>*/}
            {/*  </div>*/}
            {/*) : (*/}
            {/*  <></>*/}
            {/*)}*/}
            <div className="flex flex-row justify-between gap-8 w-full">
              <div className=" w-1/3 truncate  text-xs text-gray_600 ">Nội dung:</div>
              <div className="text-xs text-gray_900 font-medium text-right flex flex-row items-center">
                {qrCodeInfo?.note?.replace("{orderCode}", payment?.orderCode ?? "")}
                <FontAwesomeIcon
                  onClick={() => {
                    onCopyToClipboard(qrCodeInfo?.note?.replace("{orderCode}", payment?.orderCode ?? "") ?? "")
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
        </div>

        <div className="fixed bottom-0 bg-white shadow-2xl p-4 w-full">
          <div className=" flex flex-row gap-2">
            <a
              href={`${qrCodeInfo?.image?.replace?.("{totalAmount}", totalPayment.toString() ?? "")?.replace?.("{orderCode}", payment?.orderCode ?? "")}`}
              download
              rel="noopener noreferrer"
              target="_blank"
              className={"w-full bg-orange_300 text-sm text-primary text-center h-[40px] leading-[40px] rounded-[8px]"}
            >
              Tải mã QR
            </a>
            <div onClick={() => onCheckPayment(false)} className={"w-full bg-primary text-sm text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
              Tôi đã thanh toán
            </div>
          </div>{" "}
        </div>
      </Spin>
      {showBackModal && (
        <ModalBack
          onClose={() => setShowBackModal(false)}
          isOpen={showBackModal}
          onBack={() => {
            setShowBackModal(false)
            router.back()
          }}
        />
      )}
    </div>
  )
}
