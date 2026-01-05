import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { PaymentApi } from "@/api/Client/PaymentApi"
import { BankInfo } from "@/type/Payment"

export const useDeposit = (params: any, enableOn: boolean, qrType: "CBPAY" | "ALIPAY") => {
  const [qrCodeInfo, setQRCodeInfo] = useState<BankInfo>()
  const { data, isPending } = useQuery({
    queryKey: ["getCustomer", params],
    queryFn: async () => {
      if (qrType === "CBPAY") return PaymentApi.payment(params)
      return PaymentApi.getQRCode({ type: qrType })
    },
    refetchOnWindowFocus: true,
    enabled: enableOn,
  })
  useEffect(() => {
    if (data && data.data) {
      try {
        const bankInfo = JSON.parse(data.data.content || "")
        setQRCodeInfo(bankInfo)
      } catch (error) {
        console.log(error)
      }
    }
  }, [data])

  return { qrCodeInfo, paymentData: data?.data, loading: isPending }
}
