import { PaymentFailed } from "./PaymentFailed"
import { Spin } from "antd"
import { isEmpty } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import { LOGO_WORLDFIRST } from "public/cart"
import { useEffect, useState } from "react"
import { useCopyToClipboard } from "usehooks-ts"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMutation, useQuery } from "@tanstack/react-query"
import { PaymentApi } from "@/api/Client/PaymentApi"
import { BottomButtonContainer } from "@/component/DesignSystem/Basic/Button/BottomButtonContainer"
import { PrimaryButton } from "@/component/DesignSystem/Basic/Button/PrimaryButton"
import { ToastError, ToastSuccess } from "@/component/DesignSystem/Basic/Toast"
import { Header } from "@/component/Header"
import { useCurrency } from "@/hook/currency"
import { Currency } from "@/recoil"
import { apiCbPayClientWithAuth, apiClientWithAuth } from "@/util/Api/Client"

type Props = {
  orderCodes: string[]
}

export const WorldFirstPayment: React.FC<Props> = ({ orderCodes }) => {
  const { formatOriginCurrency } = useCurrency()
  const [, onCopyToClipboard] = useCopyToClipboard()
  const router = useRouter()
  const searchParams = useSearchParams()
  const status = searchParams.get("status")

  const [paymentFailed, setPaymentFailed] = useState(false)

  const onCopy = (value: string) => {
    onCopyToClipboard(value)
    ToastSuccess({ title: "Thành Công", message: "Sao chép thành công" })
  }

  const { mutate: onCreatePayment, data: paymentOrderCode, isPending: isPendingPaymentOrderCode } = useCreatePaymentMutation({ onError: () => setPaymentFailed(true) })
  const { mutate: onCheckout, isPending, data: worldfirstData } = useOnCheckoutMutation()
  const { data: orderM1 } = useQuery({
    queryKey: ["orderM1", { orderCodes }],
    queryFn: async () => {
      const rs = await PaymentApi.checkPaymentM1(orderCodes[0])
      return rs.data
    },
    enabled: status === "settlement",
  })
  const { data: orderM26 } = useQuery({
    queryKey: ["orderM26", { orderCodes }],
    queryFn: async () => {
      const rs = await PaymentApi.checkPaymentM26V2(orderCodes[0])
      return rs.data
    },
    enabled: status !== "settlement",
  })

  useEffect(() => {
    if (status === "settlement" && orderM1?.totalUnpaid && !isEmpty(orderCodes)) {
      onCreatePayment({ orderCodes, amount: orderM1?.totalUnpaid })
    }
    if (status !== "settlement" && orderM26?.totalPaymentThisTime && !isEmpty(orderCodes)) {
      onCreatePayment({ orderCodes })
    }
  }, [onCreatePayment, orderCodes, orderM1?.totalUnpaid, orderM26?.totalPaymentThisTime, status])

  useEffect(() => {
    const redirectUrl = worldfirstData?.actionForm ? JSON.parse(worldfirstData.actionForm)?.redirectUrl : ""
    if (redirectUrl) {
      window.location.href = redirectUrl
    }
  }, [worldfirstData])

  return (
    <Spin wrapperClassName={isPending || isPendingPaymentOrderCode ? "overflow-hidden" : ""} spinning={isPending || isPendingPaymentOrderCode}>
      <Header onBack={() => router.back()} title="Xác nhận thanh toán" className="bg-white" />
      <div className={"bg-gray-50 h-screen pt-[50px] flex flex-col items-center justify-between gap-4 p-4"}>
        {paymentFailed ? (
          <PaymentFailed />
        ) : (
          <>
            <div className="flex flex-col items-center gap-4">
              <img className="w-[200px] pt-10 pb-4" alt="" src={LOGO_WORLDFIRST} />
              <span className=" font-medium text-base text-gray_900">Thanh toán qua World First</span>

              <div className="text-center text-sm text-black leading-6">
                <span>
                  Thanh toán :{" "}
                  <span className="text-base text-primary font-bold text-right">
                    {formatOriginCurrency(status === "settlement" ? orderM1?.totalUnpaid : orderM26?.totalPaymentThisTime)?.formattedAmount}
                  </span>{" "}
                  <FontAwesomeIcon icon={faCopy} onClick={() => onCopy(status === "settlement" ? orderM1?.totalUnpaid : orderM26?.totalPaymentThisTime?.toString())} />
                </span>
              </div>
            </div>

            <BottomButtonContainer>
              <PrimaryButton loading={isPending} onClick={() => onCheckout(paymentOrderCode?.orderCode)} size="large">
                Thanh toán ngay
              </PrimaryButton>
            </BottomButtonContainer>
          </>
        )}
      </div>
    </Spin>
  )
}

type Arg = {
  orderCodes: string[]
  amount?: number
}

type CallBack = {
  onSuccess?: (rs: any) => void
  onError?: (err: any) => void
}

const useCreatePaymentMutation = (callback: CallBack) => {
  const searchParams = useSearchParams()
  const status = searchParams.get("status")
  const fetcher = async (arg: Arg) => {
    const createOrderRes = await apiClientWithAuth.post("/payment", {
      ...arg,
      currency: Currency.CNH,
      paymentMethod: "worldfirst",
      type: status === "settlement" ? "FEE" : "CREATE_ORDER",
      ...(status === "settlement" && { amount: arg.amount }),
    })
    return createOrderRes.data
  }

  const fn = useMutation({
    mutationKey: ["useCreatePaymentWorldFirstMutation"],
    mutationFn: fetcher,
    onError: (err: any) => {
      if (err.response?.data?.title === "warehouse_location_not_mapped") {
        ToastError({
          title: "Lỗi",
          message: "Địa chỉ nhận hàng chưa hỗ trợ",
          key: "location_not_mapped",
        })
      }
      if (err.response?.data?.title === "order_service_not_found") {
        ToastError({
          title: "Lỗi",
          message: "Dịch vụ được chọn chưa được hỗ trợ",
          key: "order_service_not_found",
        })
      }
      if (err.response?.data?.error === "payment-004") {
        ToastError({
          title: "Lỗi",
          message: "Đơn hàng này không thể thanh toán qua World First, vui lòng chọn phương thức thanh toán khác!",
        })
      }
      callback?.onError?.(err)
    },
    retry: false,
  })
  return { ...fn }
}

const useOnCheckoutMutation = () => {
  const fetcher = async (orderCode: string) => {
    const rs = await apiCbPayClientWithAuth.post("/payment/world-first", {
      code: orderCode,
      redirectUrl: `${window.location.origin}/cart-payment/worldfirst-result?sessionCode=${orderCode}`,
    })
    return rs.data
  }

  const fn = useMutation({
    mutationKey: ["useCreatePaymentWorldFirstMutation"],
    mutationFn: fetcher,
    retry: false,
  })
  return { ...fn }
}
