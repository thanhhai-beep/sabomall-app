import { ModalBack } from "../section/ModalBack"
import { ModalBLock } from "../section/ModalBLock"
import { PaymentResult } from "../section/PaymentResult"
import { VerifyPassword } from "../section/VerifyPassword"
import { Spin } from "antd"
import { useRouter } from "next/navigation"
import React, { useState } from "react"
import { useRecoilState } from "recoil"
import { Header } from "@component/Header"
import { useCurrency } from "@/hook/currency"
import { usePayment } from "@/hook/draft-order/usePayment"
import { currencyCartConfirm as currencyRecoil } from "@/recoil"
import { vnFormatter } from "@/util/Currency"

export const PaymentSaboMall = ({ orderCodes }: { orderCodes: string[] }) => {
  const router = useRouter()
  const [currency] = useRecoilState(currencyRecoil)

  const { totalPayment, loading, messageError, onSubmitPassCode, loadingPassCode, clearMessage, result, setResult, timeRemaining, setShowTimeRemaining, showModal, setShowModal, showTimeRemaining } =
    usePayment({
      orderCodes,
    })
  const { formatOriginCurrency, rateValue } = useCurrency()
  const [showBackModal, setShowBackModal] = useState(false)
  if (result !== undefined) {
    return (
      <PaymentResult
        result={result}
        onBack={() => {
          setResult(undefined)
          clearMessage()
          setShowModal(true)
        }}
      />
    )
  }
  return (
    <Spin wrapperClassName={loading ? "overflow-hidden" : ""} spinning={loading}>
      <div className={" bg-gray-50 relative  pt-[50px]"}>
        <div>
          <Header onBack={() => setShowBackModal(true)} title="Xác nhận thanh toán" className="bg-white" />
          <div className="bg-white flex flex-col justify-center items-center p-2 mt-2">
            <div className="text-gray_900 font-medium text-sm">Tổng số tiền</div>
            <div className="text-primary font-bold text-[24px] mt-2">{formatOriginCurrency(totalPayment as number).formattedAmount}</div>
            <div className="font-normal  text-gray_600 text-base">({vnFormatter((totalPayment ?? 0) * Number(rateValue))})</div>
            <div className="text-sm  text-gray_600 border-t  w-full border-gray_50 pt-4 mt-4 text-center">Tài khoản trả trước</div>
          </div>
          <div className="fixed bottom-0 bg-white shadow-2xl p-4 w-full">
            <button onClick={() => setShowModal(true)} className="bg-primary flex items-center justify-center text-white text-sm rounded-lg h-[40px] w-full">
              Thanh toán
            </button>
          </div>
        </div>
      </div>
      {showModal && !loading && (
        <VerifyPassword
          clearMessage={clearMessage}
          verifyPassword={(code) => onSubmitPassCode(code, currency)}
          isLoading={loadingPassCode}
          messageError={messageError}
          onClose={() => setShowModal(false)}
        />
      )}
      {showTimeRemaining && <ModalBLock onClose={() => setShowTimeRemaining(false)} isOpen={showTimeRemaining} timeRemaining={timeRemaining ?? 0} />}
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
    </Spin>
  )
}
