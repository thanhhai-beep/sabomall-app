import { useGetDetailOrderM1, useGetDetailOrderNewM26 } from "../useOrder"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { PaymentApi } from "@/api/Client/PaymentApi"
import { sendFbTracking } from "@/util/tracking"

export const usePayment = ({ orderCodes }: { orderCodes: string[] }) => {
  const params = useSearchParams()
  const [totalPayment, setTotalPayment] = useState<number>(0)
  const [messageError, setMessageError] = useState<string>()
  const [loadingPassCode, setLoadingPassCode] = useState<boolean>()
  const [result, setResult] = useState<boolean>()
  const [timeRemaining, setTimeRemaining] = useState<number>()
  const [showTimeRemaining, setShowTimeRemaining] = useState<boolean>()
  const [showModal, setShowModal] = useState(true)
  const { data: orderResponseM1 } = useGetDetailOrderM1(orderCodes as any, !!orderCodes)
  const { data: dataResponstM26 } = useGetDetailOrderNewM26(orderCodes as any, !!orderCodes)

  const onSubmitPassCode = async (passcode: string, currency: string) => {
    if (passcode.length !== 6) {
      setMessageError(`Mật khẩu phải có 6 chữ số`)
    } else {
      setLoadingPassCode(true)
      try {
        await PaymentApi.checkPassCode(passcode)
        const type = params.get("status") === "settlement" ? "FEE" : "CREATE_ORDER"
        const amount = params.get("status") === "settlement" ? orderResponseM1?.data?.totalUnpaid : undefined
        const res = await PaymentApi.payment({ currency: currency, orderCodes, paymentMethod: "sabomall", type: type, amount: amount })

        await PaymentApi.paymentCBPay(passcode, res.data.orderCode)
        // @ts-ignore: Add google analytics
        if (typeof window["gtag"] === "function") {
          // @ts-ignore: Add google analytics
          window["gtag"]("event", "purchase", {
            platform: "mobile_web",
            screen_name: "CartPayment",
            value: amount,
            currency,
          })
        }
        sendFbTracking("Purchase", {
          value: amount,
          currency,
        })

        setResult(true)
      } catch (error: any) {
        if (error.response.data?.errorDetails?.[0]?.message === "passcode must be 6 digits") {
          setMessageError(`Mật khẩu phải có 6 chữ số`)
        } else if (error.response?.data?.errorDetails?.numberOfEntriesRemaining) {
          setMessageError(`Mật khẩu chưa chính xác, bạn còn ${error.response?.data?.errorDetails?.numberOfEntriesRemaining} lần thử`)
        } else if (error.response?.data?.errorDetails?.timeRemaining) {
          setTimeRemaining(error.response?.data?.errorDetails?.timeRemainingLong)
          setShowTimeRemaining(true)
          setMessageError(undefined)
          setShowModal(false)
        } else {
          setResult(false)
        }
      } finally {
        setLoadingPassCode(false)
      }
    }
  }

  const { data, isPending } = useQuery({
    queryKey: ["PaymentApi-getOrders"],
    queryFn: () => PaymentApi.getOrders(orderCodes),
    refetchOnWindowFocus: false,
  })

  useEffect(() => {
    if (params.get("status") === "settlement") {
      setTotalPayment(orderResponseM1?.data?.totalUnpaid)
    } else {
      // if (data?.data && data.data.length) {
      //   let totalPayment = 0
      //   for (let index = 0; index < data.data.length; index++) {
      //     const order = data.data[index]
      //     totalPayment = totalPayment + (order.depositOnDemand / 100) * (order.totalValue + order.merchantShippingCost)
      //   }
      setTotalPayment(dataResponstM26?.data?.totalPaymentThisTime)
      // }
    }
  }, [dataResponstM26, data, orderResponseM1, params])

  const clearMessage = () => {
    setMessageError(undefined)
  }

  return {
    totalPayment,
    loading: isPending,
    messageError: messageError,
    loadingPassCode,
    onSubmitPassCode,
    clearMessage,
    result,
    setResult,
    showTimeRemaining,
    timeRemaining,
    setShowTimeRemaining,
    showModal,
    setShowModal,
  }
}

export const useGetPaymentMethod = (currency: string, enableOn: boolean) => {
  return useQuery({
    queryKey: ["payment-method.list", currency],
    queryFn: async () => {
      return await PaymentApi.getPaymentMethod({ currency })
    },
    enabled: enableOn,
  })
}
