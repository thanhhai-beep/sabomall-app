import { Spin } from "antd"
import { PaymentQRCode } from "@app/cart-payment/container/PaymentQrCode"
import { PaymentQrCodeOnePay } from "@app/cart-payment/container/PaymentQrCodeOnePay"
import { PaymentCheckQRCode } from "@app/cart-payment/section/PaymentCheckQr"
import { PaymentCheckQRPending } from "@app/cart-payment/section/PaymentCheckQrPending"
import { PaymentResult } from "@app/cart-payment/section/PaymentResult"
import { usePaymentQRCode } from "@hook/draft-order/usePaymentQRCode"
import { PaymentMethod } from "@type/Payment"

export const PaymentQRCodeWrapper = ({ orderCodes }: { orderCodes: any }) => {
  const {
    qrCodeInfo,
    payment,
    loading,
    result,
    setResult,
    onCheckPayment,
    showModalCheckPayment,
    showModalCheckPaymentPending,
    // setShowModalCheckPayment,
    setShowModalCheckPaymentPending,
    loadingCheckPayment,
  } = usePaymentQRCode({ orderCodes })

  if (result !== undefined) {
    return (
      <PaymentResult
        result={result}
        onBack={() => {
          setResult(undefined)
        }}
      />
    )
  }

  if (showModalCheckPaymentPending) {
    return <PaymentCheckQRPending onBack={() => setShowModalCheckPaymentPending(false)} />
  }

  if (showModalCheckPayment) {
    return (
      <Spin wrapperClassName={loadingCheckPayment ? "overflow-hidden" : ""} spinning={loadingCheckPayment}>
        <PaymentCheckQRCode
        // onCheckPayment={() => {
        //   onCheckPayment(true)
        // }}
        // onBack={() => setShowModalCheckPayment(false)}
        />
      </Spin>
    )
  }
  if (payment?.paymentMethod === PaymentMethod.CK) return <PaymentQRCode payment={payment} loading={loading} onCheckPayment={onCheckPayment} qrCodeInfo={qrCodeInfo} />
  else return <PaymentQrCodeOnePay payment={payment} loading={loading} onCheckPayment={onCheckPayment} qrCodeInfo={qrCodeInfo} />
}
