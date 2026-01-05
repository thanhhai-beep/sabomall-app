import { useGetDetailOrderM1 } from "../useOrder"
import { useSearchParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { useMutation, useQuery } from "@tanstack/react-query"
import { PaymentApi } from "@/api/Client/PaymentApi"
import { BankInfo, IPaymentResult } from "@/type/Payment"

export const usePaymentQRCode = ({ orderCodes }: { orderCodes: string[] }) => {
  const [result, setResult] = useState<boolean>()
  const [loadingCheckPayment, setLoadingCheckPayment] = useState<boolean>(false)
  const [payment, setPayment] = useState<IPaymentResult>()
  const [qrCodeInfo, setQRCodeInfo] = useState<BankInfo>()
  const [showModalCheckPayment, setShowModalCheckPayment] = useState<boolean>()
  const [showModalCheckPaymentPending, setShowModalCheckPaymentPending] = useState<boolean>()
  const searchParams = useSearchParams()
  const status = searchParams.get("status")

  const { data: ordersResponseM1 } = useGetDetailOrderM1(orderCodes as any, !!orderCodes)

  console.log("--------------------------------------------------------")
  console.log("ordersResponseM1", ordersResponseM1)
  console.log("--------------------------------------------------------")

  const amount = useMemo(() => {
    if (ordersResponseM1?.data) {
      return ordersResponseM1?.data?.totalUnpaid
    }
    return 0
  }, [ordersResponseM1])

  const mutation = useMutation({
    mutationKey: ["create-qr-code"],
    mutationFn: async () => {
      if (status === "settlement") {
        return PaymentApi.payment({ currency: "VND", orderCodes, isNewPayment: true, paymentMethod: "ck", type: "FEE", amount: amount })
      }
      return PaymentApi.payment({
        type: "CREATE_ORDER",
        isNewPayment: true,
        currency: "VND",
        orderCodes,
        paymentMethod: "ck",
      })
    },
    onError() {},
    onSuccess(data) {
      setPayment(data.data)
      setQRCodeInfo(JSON.parse(data.data.content ?? "") as BankInfo)
    },
  })

  const { data } = useQuery({
    queryKey: ["PaymentApi-getOrders"],
    enabled: false,
    queryFn: () => PaymentApi.checkPaymentM26(orderCodes[0]),
    refetchOnWindowFocus: false,
  })

  useEffect(() => {
    if (data?.data.achieved) {
      setResult(true)
    }
  }, [data])

  useEffect(() => {
    mutation.mutate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ordersResponseM1])
  const onCheckPayment = async (isCountDown: boolean) => {
    setLoadingCheckPayment(true)

    try {
      let data: any
      if (status === "settlement") {
        data = await PaymentApi.checkPaymentM1(orderCodes[0])
      } else {
        data = await PaymentApi.checkPaymentM26(orderCodes[0])
      }
      console.log("--------------------------------------------------------")
      console.log("data", data)
      console.log("--------------------------------------------------------")
      if (data?.data?.achieved) {
        setResult(true)
      } else {
        if (isCountDown) {
          setShowModalCheckPayment(false)
          setShowModalCheckPaymentPending(true)
        } else {
          setShowModalCheckPayment(true)
        }
      }
    } catch (error: any) {
      console.log("error", error)
    } finally {
      setLoadingCheckPayment(false)
    }
  }

  return {
    loading: mutation.isPending,
    loadingCheckPayment: loadingCheckPayment,
    result,
    setResult,
    qrCodeInfo,
    payment,
    onCheckPayment,
    showModalCheckPayment,
    showModalCheckPaymentPending,
    setShowModalCheckPayment,
    setShowModalCheckPaymentPending,
  }
}
